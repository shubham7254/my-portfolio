import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../../../context/AppContext';
import ragApiService from '../../../services/ragApi';
import Icon from '../Icon/Icon';
import './ChatWidget.css';

const sampleQuestions = [
  'What does Shubham work on at Ford?',
  "Which project best shows Shubham's computer vision work?",
  'What did Shubham build in production before Ford?'
];

const ChatWidget = () => {
  const { isMenuOpen } = useAppContext().state;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "Ask about Shubham's work, projects or skills. I'm an AI assistant and can get details wrong, so check anything important with Shubham.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAway, setIsAway] = useState(false);
  const buttonRef = useRef(null);
  const wasOpen = useRef(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Out of the way while reading down the page and next to the contact form
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const { scrollY, innerHeight } = window;
      const contact = document.getElementById('contact');
      const atContact = contact && contact.getBoundingClientRect().top < innerHeight * 0.75;
      if (atContact) setIsAway(true);
      else if (scrollY < innerHeight * 0.3 || scrollY < last - 4) setIsAway(false);
      else if (scrollY > last + 4) setIsAway(true);
      last = scrollY;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const close = () => setIsOpen(false);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      inputRef.current.focus();
    } else if (wasOpen.current) {
      // The button is hidden while the chat is open, so wait until it is back
      wasOpen.current = false;
      buttonRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEscape = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return;

    const userMessage = {
      type: 'user',
      content: message.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await ragApiService.chat(message);
      
      const botMessage = {
        type: 'bot',
        content: response.answer || 'Sorry, I couldn\'t generate a response.', 
        sources: Array.isArray(response.sources) ? response.sources : [], // Ensure array
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        type: 'bot',
        content: "Sorry, I'm having trouble connecting right now. Please try again later or contact Shubham directly through the contact form.",
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={`chat-widget ${isOpen ? 'chat-widget-open' : ''} ${isAway && !isOpen ? 'chat-widget-away' : ''}`} inert={isMenuOpen ? '' : undefined}>
      {/* Floating Chat Button */}
      <button 
        ref={buttonRef}
        className="chat-button"
        onClick={() => setIsOpen(true)}
        aria-label="Ask about Shubham"
        aria-expanded={isOpen}
      >
        <Icon name="chat" />
        <span className="chat-button-text">Ask about Shubham</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window" role="dialog" aria-label="Ask about Shubham">
          <div className="chat-header">
            <div className="chat-header-content">
              <div>
                <h2>Ask about Shubham</h2>
                <span>AI-powered assistant</span>
              </div>
            </div>
            <button 
              className="chat-close-btn"
              onClick={close}
              aria-label="Close chat"
            >
              <Icon name="close" />
            </button>
          </div>

          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div 
                key={index} 
                className={`message ${message.type} ${message.isError ? 'error' : ''}`}
              >
                <div className="message-content">
                  {typeof message.content === 'string' ? message.content : JSON.stringify(message.content)}
                  {message.sources && message.sources.length > 0 && (
                    <div className="message-sources">
                      <small>Sources: {message.sources.map(s => s.source).join(', ')}</small>
                    </div>
                  )}
                </div>
                <small className="message-time">
                  {message.timestamp.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </small>
              </div>
            ))}
            
            {isLoading && (
              <div className="message bot loading">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sample Questions */}
          {messages.length === 1 && (
            <div className="sample-questions">
              <p>Try asking:</p>
              {sampleQuestions.map((question) => (
                <button
                  key={question}
                  className="sample-question-btn"
                  onClick={() => handleSendMessage(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input-container">
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              aria-label="Your question"
              placeholder="Ask a question"
              rows="1"
              disabled={isLoading}
            />
            <button 
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputMessage.trim()}
              className="send-button"
              aria-label="Send message"
            >
              <Icon name="send" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
