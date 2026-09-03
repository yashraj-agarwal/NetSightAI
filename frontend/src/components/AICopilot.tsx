import { useState } from 'react';
import { X, Send, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AICopilot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'NetSight AI online. How can I assist with network operations today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setMessages(prev => [...prev, { role: 'assistant', content: 'Analyzing request... Querying local LLM for insights.' }]);

    // Very simple device ID extraction for the demo
    const match = userMessage.match(/\d+/);
    const deviceId = match ? parseInt(match[0]) : 1; // Default to 1 if no number found

    try {
      const response = await fetch(`http://localhost:8000/api/v1/ai/analyze/${deviceId}`, {
        method: 'POST',
      });
      const data = await response.json();
      
      const formattedResponse = `
**Observed:**
${data.observed || "N/A"}

**Analysis:**
${data.analysis || "N/A"}

**Recommendation:**
${data.recommendation || "N/A"}
      `.trim();

      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1] = { role: 'assistant', content: formattedResponse };
        return newMsgs;
      });
    } catch (error) {
      setMessages(prev => {
        const newMsgs = [...prev];
        newMsgs[newMsgs.length - 1] = { role: 'assistant', content: 'Error connecting to AI backend.' };
        return newMsgs;
      });
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-cyan-600 hover:bg-cyan-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all z-50 ring-4 ring-cyan-900/50"
      >
        <Cpu className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-slate-900 border border-slate-700 rounded-xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
              <div className="flex items-center space-x-2 text-cyan-400">
                <Cpu className="w-5 h-5" />
                <span className="font-bold">AI Copilot</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm font-mono">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-cyan-900/50 border border-cyan-800 text-cyan-50' : 'bg-slate-800 border border-slate-700 text-slate-300'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-3 bg-slate-800 border-t border-slate-700 flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about incidents..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
              <button type="submit" className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-2 rounded-md transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AICopilot;
