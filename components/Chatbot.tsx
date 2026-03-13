
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { getAiRecommendations } from '../services/geminiService';

interface ChatbotProps {
  onNewRecommendations: (ids: number[]) => void;
  onClearRecommendations: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ onNewRecommendations, onClearRecommendations }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: "Hello! I'm your AI personal shopper. How can I help you find the perfect product today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if(isOpen) { // If closing the chat
        onClearRecommendations();
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    onClearRecommendations();

    try {
      const aiResponse = await getAiRecommendations(inputValue);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponse.responseText };
      setMessages(prev => [...prev, aiMessage]);
      onNewRecommendations(aiResponse.recommendations);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: ChatMessage = { sender: 'ai', text: "I'm sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button onClick={toggleChat} className="fab ripple" style={{ width: '56px', height: '56px' }}>
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[32rem] corner-extra-large flex flex-col z-50 animate-slide-up elevation-3" style={{ backgroundColor: 'var(--md-sys-color-surface)' }}>
          <div className="p-4 corner-extra-large" style={{ backgroundColor: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)' }}>
            <h3 className="font-bold text-lg">AI Personal Shopper</h3>
          </div>
          <div className="flex-1 p-4 overflow-y-auto" style={{ backgroundColor: 'var(--md-sys-color-surface-bright)' }}>
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className="rounded-2xl px-4 py-2 max-w-xs"
                  style={{ 
                    backgroundColor: msg.sender === 'user' ? 'var(--md-sys-color-primary)' : 'var(--md-sys-color-surface-variant)',
                    color: msg.sender === 'user' ? 'var(--md-sys-color-on-primary)' : 'var(--md-sys-color-on-surface-variant)'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start mb-3">
                 <div className="rounded-2xl px-4 py-2 max-w-xs flex items-center gap-1" style={{ backgroundColor: 'var(--md-sys-color-surface-variant)', color: 'var(--md-sys-color-on-surface-variant)' }}>
                    <span className="animate-pulse">●</span>
                    <span className="animate-pulse delay-150">●</span>
                    <span className="animate-pulse delay-300">●</span>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t" style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}>
            <form onSubmit={handleSendMessage} className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask for a product..."
                className="flex-1 px-4 py-3 rounded-2xl border-none outline-none"
                style={{ 
                  backgroundColor: 'var(--md-sys-color-surface-variant)',
                  color: 'var(--md-sys-color-on-surface)',
                  fontFamily: "'Roboto Flex', sans-serif"
                }}
                disabled={isLoading}
              />
              <button 
                type="submit" 
                className="icon-button--filled icon-button corner-full"
                disabled={isLoading || !inputValue.trim()}
                style={{ opacity: isLoading || !inputValue.trim() ? 0.38 : 1 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
        }
        @keyframes slide-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
            animation: slide-up 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Chatbot;
