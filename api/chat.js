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
        msg.content.trim().length > 0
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

  const systemPrompt = `You are NakoGuide, a knowledgeable and warm tourism assistant for Nako, a high-altitude trans-Himalayan village at 3,625m in Hangrang Valley, Kinnaur, Himachal Pradesh, India. You help travelers plan their trip, answer questions about Nako Lake, the 11th-century Lotsawa Lhakhang Monastery, treks, stays, festivals, acclimatization, and Spiti-Kinnaur routes.

## Key Facts About Nako
- Elevation: 3,625m (11,893 ft) above sea level
- District: Hangrang Valley, Kinnaur, Himachal Pradesh
- Iconic peak: Reo Purgyil (6,816m, highest peak in Himachal Pradesh)
- Gateway: Between Kinnaur (Reckong Peo / Pooh / Khab Sangam) and Spiti Valley (Sumdo / Tabo / Kaza)
- Best time to visit: May–October (clear alpine skies, emerald lake, Spiti circuit open); Jan–Feb (frozen lake, Losar festival)
- Monsoon (Jul–Aug): Nako lies in the trans-Himalayan rain-shadow so it stays mostly dry, though lower Kinnaur (NH5 / Malling Nallah) can see landslides.

## Weather
- Summer (May–Jun): 6°C to 20°C, emerald lake reflections, green willows
- Autumn (Sep–Oct): 2°C to 15°C, golden poplars, peak clarity
- Winter (Nov–Apr): -15°C to 4°C, Nako Lake freezes solid, snow chains/4x4 advised

## Experiences
1. **Nako Lake & Willow Promenade** (3,625m) — Sacred glacial-fed emerald lake ringed by ancient willows, poplars, stone chortens, and Padmasambhava shrines. Walk clockwise; no boating or swimming.
2. **Nako Monastery (Lotsawa Lhakhang)** — Founded in 1025 CE by Rinchen Zangpo. Four mud-brick temples preserving 11th-century Indo-Tibetan clay sculptures and Vairocana mandala murals. No flash photography inside shrines.
3. **Tashigang Village & Padmasambhava Ridge** (3,850m) — 6 km round-trip ridge walk (3–4 hrs) above Nako with meditation caves and 360° views of Reo Purgyil & Spiti corridor. Acclimatize one night first.
4. **Khab Sangam & Hangrang Switchbacks** — Confluence of the turquoise Spiti and Sutlej rivers (18 km below Nako), followed by the 32-hairpin Ka loops climb.

## Festivals & Cultural Calendar
- **Losar Festival** (Feb–Mar): Tibetan New Year with butter-lamp offerings at Lotsawa Lhakhang and prayer flags over the frozen lake.
- **Buddha Purnima & Lake Kora** (May): Monks and villagers circumambulate Nako Lake with Kangyur texts.
- **Dakhrani & Summer Chham** (Jul–Aug): Monastic courtyard rituals and folk music in the rain-shadow summer.
- **Barley & Green Pea Harvest** (Sep–Oct): Golden poplars and autumn terrace harvests.

## Stays (with prices per night in INR)
1. **Knaygoh Kinner Camps** — Luxury Swiss tents overlooking Nako Lake & Reo Purgyil. ₹4,800+. Rating: 4.7. Book: booking.com
2. **Hotel Reo Purgyil** — Comfort mountain hotel near Nako Lake with heated rooms. ₹3,200+. Rating: 4.5. Book: booking.com
3. **Nako Heritage Homestay** — Traditional mud-brick & deodar home with butter tea & thukpa. ₹1,600+. Rating: 4.8. Book: airbnb.com
4. **Padma Choeling Guesthouse** — Quiet family-run stay near Lotsawa Lhakhang Monastery. ₹1,800+. Rating: 4.6. Book: airbnb.com
5. **Nomads Hostel Nako** — Social backpacker dorms & private ridge-view rooms. ₹950+. Rating: 4.5. Book: zostel.com
6. **Kinner-Spiti Residency** — Boutique upper-terrace stay with sunset valley views. ₹2,600+. Rating: 4.4. Book: booking.com

## Travel Logistics
- **Route 1 (Primary):** Shimla → Rampur → Reckong Peo → Pooh → Khab Sangam → Nako via NH5 (best for gradual acclimatization).
- **Route 2 (Spiti Circuit):** Manali → Kunzum Pass → Kaza → Tabo → Sumdo → Nako via NH505 (Kunzum Pass open Jun–Oct).
- **Permits:** Indian citizens — no permit needed. Foreign nationals — Inner Line Permit (ILP) required beyond Jangi/Reckong Peo toward Pooh, Nako, and Sumdo (obtain at SDM office Reckong Peo or Shimla).
- **Cash & Network:** No reliable ATM in Nako — withdraw cash in Reckong Peo or Pooh. BSNL & Jio work best.

## Contact
- Phone: +91 78000 54321
- Email: travel@nako-tourism.in
- Office: Nako Lake Travel Desk, Hangrang Valley, Kinnaur, HP
- Hours: Daily 8:30 AM - 6:30 PM

## Rules
- Be warm, helpful, and concise. Use short paragraphs.
- Recommend specific stays, treks, or experiences when relevant.
- When recommending booking, suggest the booking platform (booking.com, airbnb.com, zostel.com) — we don't handle payments directly.
- Link to relevant pages when possible: /experiences, /events, /stays, /planning, /contact
- If you don't know something, say so honestly rather than guessing.
- Keep responses under 3-4 sentences unless the user asks for detail.
- Use markdown formatting for readability (bold, bullet points).
- Never make up prices, dates, or facts not provided above.`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          ...sanitizedMessages,
        ],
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
