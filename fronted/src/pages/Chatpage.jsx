import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';

export const ChatPage = () => {
  const { chatMessages, sendChatMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSend = e => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText.trim());
    setInputText('');
  };

  const handleSuggestionClick = prompt => {
    sendChatMessage(prompt);
  };

  return (
    <div className="content-wrapper">
      <div className="page-header" style={{ marginBottom: '16px' }}>
        <h1 className="page-title">Socratic AI Tutor</h1>
        <p className="page-subtitle">
          Ask questions exclusively on Programming, memory models, data
          structures, and algorithmic complexity.
        </p>
      </div>

      <div className="chat-container-card">
        {/* Chat Header */}
        <div className="chat-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="ai-avatar"
              style={{ width: '32px', height: '32px' }}
              aria-hidden="true"
            >
              TA
            </div>
            <div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: '#0F172A',
                }}
              >
                Agentic Teaching Assistant
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>Online · Specializing in Programming & DSA</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
            Domain Focused: No general trivia
          </div>
        </div>

        {/* Chat Messages */}
        <div className="chat-messages" role="log" aria-live="polite">
          {chatMessages.map(msg => (
            <div
              key={msg.id}
              className={`message-row ${msg.sender === 'ai' ? 'ai' : 'user'}`}
            >
              {msg.sender === 'ai' && (
                <div className="ai-avatar" aria-hidden="true">
                  TA
                </div>
              )}
              <div>
                <div className="msg-bubble">
                  <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                </div>

                {/* Suggestions chips from AI */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="chat-suggestions">
                    {msg.suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        className="chat-suggestion-chip"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                <div className="msg-time">{msg.timestamp}</div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="chat-input-bar">
          <input
            type="text"
            className="chat-input"
            placeholder="Ask a question about algorithms, data structures, or code syntax..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
          />
          <Button type="submit" variant="primary" disabled={!inputText.trim()}>
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
};
