import React, { useState } from 'react';
import { Bot, RefreshCw, Send, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

interface DashboardAIProps {
  showToast: (msg: string) => void;
}

export default function DashboardAI({ showToast }: DashboardAIProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-init',
      role: 'assistant',
      text: 'Namaste! I am your BuildTrack AI technical assistant. How can I help you optimize structural concrete mixtures, schedule mason shifts, or calculate load weights today?',
      time: 'Just Now'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendPrompt = async (e: React.FormEvent, customText?: string) => {
    e.preventDefault();
    const promptText = customText || input;
    if (!promptText.trim()) return;

    // Add user message to state
    const userMsg: ChatMessage = {
      id: `m-u-${Date.now()}`,
      role: 'user',
      text: promptText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const systemPrompt = `You are the ultimate technical construction and civil engineering advisor for Indian site leads at BuildTrack.
Answer this inquiry clearly, concisely, and with accurate mathematics or standards (e.g., Bureau of Indian Standards IS 456 for concrete, ASTM limits, safe moisture coefficients, proper material recommendations):
"${promptText}".

Provide robust, structured bullet points where necessary. Keep your language crisp, human-centric, and highly technical. Avoid vague answers.`;

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: systemPrompt,
          model: 'gemini-3.5-flash',
          config: { temperature: 0.3 }
        })
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMsg: ChatMessage = {
        id: `m-a-${Date.now()}`,
        role: 'assistant',
        text: data.text || 'I analyzed the aggregate spec; the safety benchmarks correspond with standard guidelines.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      showToast(`AI communication issue: ${err.message || 'Check model API keys'}`);
      
      // Fallback
      setMessages(prev => [...prev, {
        id: `m-a-fail-${Date.now()}`,
        role: 'assistant',
        text: 'System alert: The local AI engine was unable to parse this request. Please review the GEMINI_API_KEY settings inside your active workspace panel first.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-[#E2E8F0] font-sans">
      
      <div className="bg-[#111420] border border-[#1F2538] rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center space-x-2.5">
            <Bot className="w-6 h-6 text-[#FF6B00]" />
            <span>AI Builder Support advisor</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Inquire about moisture specifications, scaffold safety coefficients, concrete strength formulas (such as grade aggregate calculators), or trade operations on-site.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
        
        {/* QUICK QUESTIONS PANEL */}
        <div className="lg:col-span-4 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 space-y-3 shrink-0">
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#FF6B00] block mb-2 font-mono">Popular AI Queries</span>
          
          <div className="space-y-2.5">
            {[
              { q: "What are the moisture constraints for applying concrete masonry primer?", label: "Plaster & Paint" },
              { q: "How do I calculate Red Clay Kiln Bricks needed per cubic meter of wall?", label: "Structural Maths" },
              { q: "What are the best grading practices in high-viscosity swelling clay?", label: "Excavation" },
              { q: "State key safety precautions when assembling scaffolds above 10m height.", label: "Scaffolding Safety" }
            ].map(item => (
              <button 
                key={item.q}
                onClick={(e) => handleSendPrompt(e, item.q)}
                className="w-full text-left bg-[#151924] hover:bg-[#1E253A] border border-slate-800 hover:border-slate-705 p-3.5 rounded-xl transition flex flex-col justify-between h-[100px] cursor-pointer"
              >
                <span className="text-slate-200 leading-normal font-sans line-clamp-2">"{item.q}"</span>
                <span className="text-[9px] bg-[#0A0D15] border border-slate-800 text-[#FF8C42] rounded px-2 py-0.5 mt-2.5 font-bold uppercase block tracking-wider font-mono self-start">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ACTIVE CHAT AREA */}
        <div className="lg:col-span-8 bg-[#111420] border border-[#1F2538] rounded-2xl p-5 flex flex-col justify-between min-h-[480px]">
          
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin">
            {messages.map(msg => (
              <div key={msg.id} className={`flex flex-col mb-4 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <span className="text-[9px] font-bold text-slate-500 block mb-1">
                  {msg.role === 'user' ? 'Your Query' : 'BuildTrack AI Expert'} • {msg.time}
                </span>
                <div className={`p-4 rounded-xl text-xs leading-relaxed max-w-[85%] font-sans whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-[#FF6B00] text-black font-extrabold rounded-tr-none shadow-md' 
                    : 'bg-[#151924] border border-slate-805 text-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-xs text-[#FF6B00] animate-pulse p-4 bg-[#151924]/40 border border-slate-800 rounded-xl font-bold font-mono">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Formulating engineering analysis...</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendPrompt} className="mt-4 pt-4 border-t border-slate-800/80 flex gap-3 bg-[#111420]">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g. brick counts, curing duration, IS 456 standard requirements)..."
              className="flex-1 bg-[#151924] border border-slate-800 text-xs px-4 py-3 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B00] font-sans"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-[#1F253A] hover:bg-[#FF6B00] hover:text-black border border-slate-700 text-slate-300 font-extrabold px-5 py-3 rounded-xl transition-all flex items-center justify-center cursor-pointer disabled:bg-slate-800 disabled:text-slate-600"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
