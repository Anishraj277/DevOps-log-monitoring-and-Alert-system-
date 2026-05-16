import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Sparkles, Send, Loader2, Cpu } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  isPredictive?: boolean;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: 'ObserveOps AI Agent initialized. I am monitoring the system for anomalies. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const query = userMsg.text.toLowerCase();
      let aiText = "I have analyzed the current telemetry. All primary services are operating within normal parameters. Is there a specific subsystem you'd like me to investigate?";
      let isPredictive = false;
      
      // Advanced Mock NLP Router
      if (query.includes('fail') || query.includes('error') || query.includes('broken')) {
        aiText = "Based on recent logs, the API Gateway experienced multiple 503 Service Unavailable errors due to upstream timeouts from the Payment Service. I recommend checking the payment-service replica count.";
      } else if (query.includes('predict') || query.includes('future') || query.includes('trend')) {
        aiText = "Predictive Analysis: Disk usage on database-master is trending upwards exponentially. It will likely exceed 90% capacity within 2.5 hours if current I/O write rates persist.";
        isPredictive = true;
      } else if (query.includes('security') || query.includes('attack') || query.includes('hacked') || query.includes('brute')) {
        aiText = "Security Analysis: I detected a distributed brute force signature from multiple external IPs targeting the auth-service. Automated mitigation has temporarily throttled those IP ranges.";
      } else if (query.includes('status') || query.includes('health') || query.includes('system')) {
        aiText = "The global system status is currently HEALTHY. However, I am tracking elevated latency (240ms) in the ap-southeast-1 region cloud infrastructure.";
      } else if (query.includes('database') || query.includes('sql') || query.includes('db')) {
        aiText = "The primary PostgreSQL database is running at 65% CPU. There was a blocked SQL Injection attempt 12 minutes ago, but no data was exfiltrated.";
      } else if (query.includes('latency') || query.includes('slow') || query.includes('lag')) {
        aiText = "I see a 450% spike in average API latency on the payment-service. This correlates with a recent CPU spike. Would you like me to simulate a restart of the affected pods?";
      } else if (query.includes('why') || query.includes('root cause') || query.includes('investigate')) {
        aiText = "Correlating log streams across the microservices reveals that a configuration drift during the last CI/CD deployment caused the environment variables to drop. This is the root cause of the current instability.";
      } else if (query.includes('fix') || query.includes('resolve') || query.includes('help')) {
        aiText = "I can execute an automated remediation script to restart the failing services and rollback the latest deployment. Shall I proceed with the rollback?";
      } else if (query.includes('yes') || query.includes('proceed') || query.includes('do it')) {
        aiText = "Executing remediation protocol... [OK]. The services are restarting. Monitoring health checks... System is returning to nominal state.";
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'ai', text: aiText, isPredictive }]);
      setIsTyping(false);
    }, Math.random() * 1000 + 1000); // Random delay between 1s and 2s for realism
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-cyan-600 to-purple-600 p-4 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:scale-110 transition-transform flex items-center justify-center text-white"
      >
        <Bot size={28} />
        <div className="absolute top-0 right-0 w-3 h-3 bg-rose-500 rounded-full animate-ping" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-slate-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.2)] z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 border-b border-cyan-500/20 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-cyan-500/20 p-2 rounded-lg text-cyan-400">
                  <Cpu size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-cyan-400 flex items-center gap-2">ObserveOps AI <Sparkles size={14} /></h3>
                  <p className="text-xs text-slate-400">Powered by Agentic LLM</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.sender === 'user' ? 'bg-cyan-600 text-white rounded-tr-none' : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'} ${msg.isPredictive ? 'border-purple-500/50 bg-purple-900/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]' : ''}`}>
                    {msg.isPredictive && <div className="flex items-center gap-1 text-purple-400 text-xs font-bold mb-1"><Sparkles size={12}/> AI PREDICTION</div>}
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700 p-3 rounded-2xl rounded-tl-none text-cyan-400 flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" /> Analyzing telemetry...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-cyan-500/20 bg-slate-900">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about incidents, root causes..."
                  className="w-full bg-slate-800 text-slate-200 rounded-full pl-4 pr-12 py-3 outline-none border border-cyan-500/30 focus:border-cyan-400 transition-colors text-sm"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-colors"
                >
                  <Send size={16} className="translate-x-[-1px] translate-y-[1px]" />
                </button>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
