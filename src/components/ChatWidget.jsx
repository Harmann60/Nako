import { useState, useRef, useEffect, Fragment } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Where would you like to start? I can help with walks, village life, stays and getting here. Check current conditions with your host.',
};
const SUGGESTIONS = ['What can I see?', 'Where can I stay?', 'Getting to Nako', 'Do I need a permit?'];

const LOCAL_GUIDE_TOPICS = [
  [
    /permit|route|reach|bus|shimla|spiti|ilp|getting|altitude|weather|pack/i,
    'The road from Shimla follows NH 5 to Khab and NH 505 towards Nako. Foreign visitors need permits in parts of Kinnaur and Spiti. Confirm your route with district officials. See [Travel planning](/planning) for current guidance links.',
  ],
  [
    /stay|hotel|room|hostel|camp|budget|book/i,
    'Try Rikpa Homestay for a village stay, Amar Homestay for a mud house, Lake View Hotel for a room opposite the water or Knaygoh Kinner Camps for tents. Search and save options on [Stays](/stays).',
  ],
  [
    /culture|season|festival|losar|event|harvest/i,
    'Look for green fields in summer and golden poplars in autumn. Ask locally about dates and invitations for Losar. See [Culture and seasons](/events).',
  ],
  [/contact|phone|help|office/i, 'See [Visitor contacts](/contact) for tourism offices and transport.'],
  [
    /lake|see|sight|monastery|walk|trek|hike|experience|do in nako/i,
    'Start at **Nako Lake**, then ask about access to the old temple compound. If acclimatised, speak to a local guide about the trail to Tashigang. See [Experiences](/experiences).',
  ],
];

function getLocalFallbackReply(query) {
  const match = LOCAL_GUIDE_TOPICS.find(([pattern]) => pattern.test(query));
  return (
    '**Local guide**\n' +
    (match?.[1] ||
      'I can answer basic questions about walks, stays, seasons and routes. Try the [FAQs](/faq) for more.')
  );
}

function renderInlineFormatting(text, onNavigate) {
  const parts = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={match.index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={match.index}>{token.slice(1, -1)}</em>);
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        if (href.startsWith('/')) {
          parts.push(
            <Link key={match.index} to={href} className="chat-inline-link" onClick={onNavigate}>
              {label}
            </Link>,
          );
        } else if (/^https?:\/\//i.test(href)) {
          parts.push(
            <a
              key={match.index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-inline-link"
            >
              {label}
            </a>,
          );
        } else {
          parts.push(label);
        }
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMessage({ text, onNavigate }) {
  const lines = text.split('\n');
  const blocks = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="chat-msg-list">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item, onNavigate)}</li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    const bulletMatch = /^\s*[-*]\s+(.*)$/.exec(line);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList(`line-${index}`);
      if (line.trim() === '') {
        if (blocks.length > 0) {
          blocks.push(<div key={`sp-${index}`} className="chat-msg-spacer" />);
        }
      } else {
        blocks.push(
          <p key={`p-${index}`} className="chat-msg-p">
            {renderInlineFormatting(line, onNavigate)}
          </p>,
        );
      }
    }
  });

  flushList('end');
  return <>{blocks}</>;
}

export default function ChatWidget({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleClickOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, setIsOpen]);

  async function sendMessage(text) {
    const userMessage = { role: 'user', content: text };
    const newMessages = [...messages, userMessage];
    const apiMessages = newMessages
      .filter((msg) => msg.id !== 'welcome')
      .map(({ role, content }) => ({ role, content }));

    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    trackEvent('chat_message_sent', { messageCount: apiMessages.length });

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok || !res.body) {
        const fallbackText = getLocalFallbackReply(text);
        setMessages([...newMessages, { role: 'assistant', content: fallbackText }]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = '';
      let buffer = '';

      setMessages([...newMessages, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data: ')) continue;
          const data = trimmed.slice(6);
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.content) {
              assistantContent += parsed.content;
              setMessages([...newMessages, { role: 'assistant', content: assistantContent }]);
            }
          } catch {
            // Skip incomplete or malformed SSE JSON frame
          }
        }
      }

      if (!assistantContent) {
        setMessages([...newMessages, { role: 'assistant', content: getLocalFallbackReply(text) }]);
      }
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: getLocalFallbackReply(text) }]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    sendMessage(trimmed);
  }

  function handleSuggestionClick(text) {
    if (isLoading) return;
    sendMessage(text);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  function handleReset() {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
  }

  return (
    <>
      <div
        ref={panelRef}
        data-lenis-prevent=""
        hidden={!isOpen}
        className={`chat-widget-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="NakoGuide Tourism Assistant"
        aria-hidden={!isOpen}
      >
        <div className="chat-panel-header">
          <div className="chat-panel-header-info">
            <div className="chat-avatar">N</div>
            <div>
              <h4 className="chat-panel-title">NakoGuide</h4>
              <span className="chat-panel-status">Nako Travel Assistant</span>
            </div>
          </div>
          <div className="chat-panel-actions">
            {messages.length > 1 ? (
              <button
                type="button"
                className="chat-panel-reset"
                onClick={handleReset}
                disabled={isLoading}
                aria-label="Clear conversation"
              >
                Clear
              </button>
            ) : null}
            <button
              type="button"
              className="chat-panel-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="chat-panel-messages" role="log">
          {messages.map((msg, i) => (
            <Fragment key={msg.id || i}>
              <div className={`chat-msg ${msg.role}`}>
                {msg.role === 'assistant' && <div className="chat-msg-avatar">N</div>}
                <div className="chat-msg-bubble">
                  <FormattedMessage text={msg.content} onNavigate={() => setIsOpen(false)} />
                </div>
              </div>
            </Fragment>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="chat-msg assistant">
              <div className="chat-msg-avatar">N</div>
              <div className="chat-msg-bubble typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                type="button"
                className="chat-suggestion-btn"
                onClick={() => handleSuggestionClick(s)}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <form className="chat-panel-input" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Ask about Nako"
            placeholder="Ask about Nako…"
            disabled={isLoading}
            maxLength={2000}
            className="chat-input-field"
          />
          <button
            type="submit"
            className="chat-send-btn"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
