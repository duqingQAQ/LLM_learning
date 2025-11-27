import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, MessageSquare, Loader2 } from 'lucide-react';
import { getGeminiChat, sendMessageToGemini } from '../services/gemini';
import { ChatMessage } from '../types';
import { Chat, GenerateContentResponse } from '@google/genai';

interface AIChatProps {
  context?: string;
}

const AIChat: React.FC<AIChatProps> = ({ context }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: "你好！我是你的LLM学习助手。关于当前的很多项目或理论细节，随时问我。" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session
    if (!chatRef.current) {
        const chat = getGeminiChat();
        if (chat) {
            chatRef.current = chat;
        }
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    let fullContextInput = input;
    if (context) {
        fullContextInput = `[Context: User is looking at roadmap stage: "${context}"]\n\nQuestion: ${input}`;
    }

    try {
      const stream = await sendMessageToGemini(chatRef.current, fullContextInput);
      
      const botMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMsgId, role: 'model', text: '' }]);

      let accumulatedText = '';
      
      for await (const chunk of stream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          accumulatedText += c.text;
          setMessages(prev => 
            prev.map(m => m.id === botMsgId ? { ...m, text: accumulatedText } : m)
          );
        }
      }
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "Sorry, I encountered an error connecting to the model.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-lg transition-all z-50 flex items-center gap-2"
      >
        <Bot size={24} />
        <span className="font-semibold hidden md:inline">Ask AI Tutor</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-full md:w-[400px] h-[600px] bg-slate-900 border border-slate-700 rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-2 text-white">
          <Bot size={20} className="text-indigo-400" />
          <h3 className="font-bold text-sm">LLM Tutor (Gemini 2.5)</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] rounded-lg p-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white' 
                  : msg.isError 
                    ? 'bg-red-900/50 text-red-200 border border-red-800'
                    : 'bg-slate-800 text-slate-200 border border-slate-700'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                <Loader2 size={16} className="animate-spin text-indigo-400" />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={process.env.API_KEY ? "Ask about transformers, training..." : "API_KEY missing in environment"}
            disabled={!process.env.API_KEY}
            className="flex-1 bg-slate-900 text-white border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !process.env.API_KEY}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
        {!process.env.API_KEY && (
             <p className="text-xs text-red-400 mt-2">API Key not configured in environment variables.</p>
        )}
      </div>
    </div>
  );
};

export default AIChat;