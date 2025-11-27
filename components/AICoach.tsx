import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User } from 'lucide-react';
import { ChatMessage, HealthMetrics } from '../types';
import { generateHealthInsight } from '../services/geminiService';

interface AICoachProps {
  metrics: HealthMetrics;
}

export const AICoach: React.FC<AICoachProps> = ({ metrics }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: `你好！我是你的 AI 健康助手。今天感觉如何？`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await generateHealthInsight(metrics, input);

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-80 bg-zinc-900/50 rounded-xl overflow-hidden border border-zinc-800">
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'} space-x-2`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-auto ${
                msg.role === 'user' ? 'bg-zinc-700' : 'bg-indigo-600'
              }`}>
                {msg.role === 'user' ? <User className="w-3 h-3 text-white" /> : <Bot className="w-3 h-3 text-white" />}
              </div>
              <div className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-zinc-700 text-white rounded-br-none' 
                  : 'bg-indigo-600 text-white rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="flex flex-row space-x-2">
              <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center mt-auto">
                 <Bot className="w-3 h-3 text-white" />
              </div>
              <div className="px-3 py-2 rounded-2xl rounded-bl-none bg-indigo-600/50">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1 h-1 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1 h-1 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-2 bg-zinc-800/50 border-t border-zinc-700/50 flex space-x-2">
          <input 
            type="text"
            className="flex-1 bg-black text-white placeholder-zinc-600 border border-zinc-700 rounded-full px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 transition-all"
            placeholder="询问健康建议..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={loading}
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-full transition-colors"
          >
            <Send className="w-3 h-3" />
          </button>
      </div>
    </div>
  );
};