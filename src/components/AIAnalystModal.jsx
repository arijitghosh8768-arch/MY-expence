import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, HelpCircle } from 'lucide-react';
import { generateSmartInsights } from '../utils/insights';

export const AIAnalystModal = ({ isOpen, onClose, data }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I am your AI Data Analyst. Ask me anything about your uploaded Excel spreadsheet (e.g., 'Why did expenses increase?', 'Which category should I reduce?', 'What is my highest spend?')."
    }
  ]);

  if (!isOpen) return null;

  const totalSpend = data.reduce((sum, item) => sum + item.amount, 0);

  // Pre-calculated stats to strictly answer queries from Excel data
  const catTotals = {};
  data.forEach(item => {
    catTotals[item.category] = (catTotals[item.category] || 0) + item.amount;
  });

  const sortedCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);

  const handleSend = (userQuestion) => {
    const q = (userQuestion || query).toLowerCase().trim();
    if (!q) return;

    const newMessages = [...messages, { sender: 'user', text: userQuestion || query }];

    let responseText = "";

    if (q.includes('reduce') || q.includes('cut') || q.includes('save')) {
      if (sortedCat.length > 0) {
        const top = sortedCat[0];
        const second = sortedCat[1];
        responseText = `Based on your Excel data, you should focus on reducing your **${top[0]}** category (Total: ₹${top[1].toLocaleString('en-IN')}). ${
          second ? `Second largest potential area for optimization is **${second[0]}** (₹${second[1].toLocaleString('en-IN')}).` : ''
        }`;
      }
    } else if (q.includes('increase') || q.includes('why') || q.includes('pattern')) {
      const insights = generateSmartInsights(data);
      responseText = insights.map(i => i.text).join(' ');
    } else if (q.includes('biggest') || q.includes('highest') || q.includes('max')) {
      const dayTotals = {};
      data.forEach(item => dayTotals[item.date] = (dayTotals[item.date] || 0) + item.amount);
      const topDay = Object.entries(dayTotals).sort((a, b) => b[1] - a[1])[0];
      responseText = `Your single largest spending category is **${sortedCat[0]?.[0]}** (₹${sortedCat[0]?.[1].toLocaleString('en-IN')}), and your highest spending day was **${topDay?.[0]}** with ₹${topDay?.[1].toLocaleString('en-IN')}.`;
    } else {
      responseText = `Summary: Total spending across ${data.length} transactions is ₹${totalSpend.toLocaleString('en-IN')}. Your top category is ${sortedCat[0]?.[0]} (₹${sortedCat[0]?.[1].toLocaleString('en-IN')}).`;
    }

    newMessages.push({ sender: 'ai', text: responseText });
    setMessages(newMessages);
    setQuery('');
  };

  const sampleQuestions = [
    "Which category should I reduce?",
    "Why did my expenses increase?",
    "Show me my biggest spending patterns."
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl shadow-2xl flex flex-col h-[520px] overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-200">AI Data Analyst (V3)</h3>
              <p className="text-[11px] text-slate-400">Strictly powered by calculated Excel dataset</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Message History */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`p-1.5 rounded-lg shrink-0 ${
                msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
              }`}>
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800/80 text-slate-200 border border-slate-700/60 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Sample Suggestions */}
        <div className="px-4 py-2 bg-slate-950/40 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto">
          <HelpCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-[11px] bg-slate-800/80 hover:bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full whitespace-nowrap border border-slate-700 transition"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask about your Excel data..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-900 text-slate-200 text-xs rounded-xl px-3.5 py-2.5 border border-slate-800 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={() => handleSend()}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-md transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
