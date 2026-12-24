import stays from '../public/data/stays.json' with { type: 'json' };

const ALLOWED_ROLES = new Set(['user', 'assistant']);
const MAX_MESSAGES = 16;
const MAX_CONTENT_LENGTH = 2000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body || {};

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  const sanitizedMessages = messages
    .filter(
      (msg) =>
        msg &&
        typeof msg === 'object' &&
        ALLOWED_ROLES.has(msg.role) &&
        typeof msg.content === 'string' &&
        msg.content.trim().length > 0,
    )
    .slice(-MAX_MESSAGES)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, MAX_CONTENT_LENGTH),
    }));

  if (sanitizedMessages.length === 0) {
    return res.status(400).json({ error: 'At least one valid message is required' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'OpenAI API key not configured' });
  }

  const systemPrompt = `You are NakoGuide, an independent visitor guide to Nako in Kinnaur, Himachal Pradesh. Answer briefly in the visitor’s language. Use Markdown links to the relevant pages below.
- [Experiences](/experiences) covers Nako Lake and its willow-lined shore, the four historic temples of Nako Monastery, the trail towards Tashigang and the Khab river confluence.
- [Culture and seasons](/events) covers Losar, the growing season and autumn colour. Ask hosts for dates and permission before attending ceremonies.
- [Stays](/stays) has a searchable directory with bookmarks. These are the local listings.
${stays.map(({ title, type, desc }) => type + ' - ' + title + ' — ' + desc).join('\n')}
 We cannot take reservations or quote prices.
- [Travel planning](/planning) includes an itinerary builder. Approach via Shimla, NH 5 to Khab and NH 505 to Nako or from Kaza via Tabo and Sumdo. This is a high-altitude village above 3,600 metres. Encourage gradual ascent and professional advice for health questions.
- Foreign visitors need permits for certain areas. Refer travellers to [Visitor contacts](/contact) for official confirmation. Do not claim live road, weather, permit or booking information. Never invent phone numbers, reviews, rates or facts. Say when unsure.`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'system', content: systemPrompt }, ...sanitizedMessages],
        stream: true,
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return res.status(response.status).json({ error: 'Failed to get response from AI' });
    }

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data: ')) continue;
        const data = trimmed.slice(6);
        if (data === '[DONE]') {
          res.write('data: [DONE]\n\n');
          continue;
        }
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            res.write(`data: ${JSON.stringify({ content })}\n\n`);
          }
        } catch {
          // Skip malformed JSON
        }
      }
    }

    res.end();
  } catch (error) {
    console.error('Chat API error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.end();
    }
  }
}
