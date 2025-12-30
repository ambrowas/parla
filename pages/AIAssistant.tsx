
import React, { useState, useRef, useEffect } from 'react';
import { Send, Cpu, Bot, User, Sparkles, Loader2, Info } from 'lucide-react';
import { getLegislativeInsights } from '../services/geminiService';
import { MOCK_MEMBERS, MOCK_COMMITTEES } from '../constants';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '¡Hola! Soy el asistente inteligente de PARLA. ¿En qué puedo ayudarte hoy con la gestión del Parlamento de Guinea Ecuatorial?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const context = `
      Diputados registrados: ${MOCK_MEMBERS.length}.
      Comisiones activas: ${MOCK_COMMITTEES.map(c => c.name).join(', ')}.
      Presidente Cámara: Gaudencio Mohaba Mesu.
      Presidenta Senado: Teresa Efua Asangono.
    `;

    const response = await getLegislativeInsights(input, context);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response || 'No he podido procesar esa información en este momento.',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
              <Cpu className="text-blue-500" />
              Asistente Legislativo IA
            </h1>
            <p className="text-slate-500">Consultas inteligentes sobre la estructura y personal parlamentario.</p>
         </div>
         <div className="bg-blue-50 px-4 py-2 rounded-xl text-blue-700 text-sm flex items-center gap-2 border border-blue-100">
            <Sparkles size={16} />
            Impulsado por Gemini 3
         </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden relative">
        {/* Chat History */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                  {msg.role === 'user' ? <User className="text-white" size={20} /> : <Bot className="text-white" size={20} />}
                </div>
                <div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="flex gap-3">
                 <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center">
                   <Loader2 className="text-white animate-spin" size={20} />
                 </div>
                 <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-pulse">
                   Analizando base de datos parlamentaria...
                 </div>
               </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100">
           <div className="flex items-center gap-2 bg-white p-2 rounded-2xl shadow-inner border border-slate-200">
              <input 
                type="text" 
                placeholder="Pregúntame sobre diputados, senadores o comisiones..."
                className="flex-1 bg-transparent border-none outline-none px-4 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-emerald-600 p-3 rounded-xl text-white hover:bg-emerald-700 transition-colors disabled:opacity-50"
              >
                <Send size={20} />
              </button>
           </div>
           <div className="mt-4 flex items-center gap-2 justify-center text-[11px] text-slate-400">
              <Info size={12} />
              Este asistente utiliza inteligencia artificial generativa para análisis parlamentario.
           </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
