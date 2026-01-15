import React, { useState } from 'react';

const AutomationRules: React.FC = () => {
  const [rules, setRules] = useState([
    { id: '1', name: 'Ambient synchronization', trigger: 'Motion detected', condition: 'Luminance < 100lx', action: 'Primary grid -> On', active: true },
    { id: '2', name: 'Atmospheric balancer', trigger: 'Humidity levels < 30%', condition: 'Room occupied', action: 'Vapor nodes -> Active', active: true },
    { id: '3', name: 'Midnight sentry', trigger: 'Schedule 23:30', condition: 'No activity', action: 'Perimeter -> Secure', active: false },
  ]);

  return (
    <div className="space-y-16 max-w-[1000px] mx-auto animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="space-y-6">
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight font-display capitalize leading-none">Smart Logic</h2>
          <p className="text-white/25 font-semibold text-lg lg:text-xl capitalize max-w-2xl leading-relaxed">Programmable triggers for autonomous operation.</p>
        </div>
        <button className="bg-white text-black px-10 py-5 rounded-[1.75rem] font-black text-[12px] capitalize tracking-widest shadow-lg hover:bg-teal-400 transition-all hover:scale-105 active-elastic shrink-0">
          + Add logic
        </button>
      </header>

      <div className="grid gap-10">
        {rules.map(rule => (
          <div key={rule.id} className="hyper-glass p-10 md:p-12 rounded-[3rem] border border-white/5 flex flex-col lg:flex-row items-center gap-10 group transition-all duration-500 hover:bg-white/[0.04]">
            <div className={`w-20 h-20 rounded-[1.75rem] flex items-center justify-center text-4xl transition-all duration-500 ${rule.active ? 'bg-teal-500 text-black shadow-[0_0_30px_rgba(20,184,166,0.3)]' : 'bg-white/5 text-white/5 grayscale opacity-30'}`}>
              {rule.active ? '⚡' : '🌙'}
            </div>
            
            <div className="flex-1 text-center lg:text-left">
              <div className="flex flex-col md:flex-row items-center lg:justify-start gap-6 mb-4">
                <h4 className="text-2xl font-black text-white tracking-tight capitalize">
                  {rule.name}
                </h4>
                {!rule.active && <span className="text-[10px] bg-white/5 text-white/20 px-4 py-1.5 rounded-full font-black tracking-widest capitalize border border-white/10">Standby</span>}
              </div>
              <p className="text-white/25 text-lg font-semibold capitalize leading-relaxed">
                When <span className="text-teal-400">{rule.trigger}</span> 
                {rule.condition !== 'None' && <span> with <span className="text-white">{rule.condition}</span></span>} 
                , execute <span className="text-white underline decoration-teal-500 decoration-2 underline-offset-8">{rule.action}</span>
              </p>
            </div>

            <div className="flex items-center gap-8 shrink-0">
              <button 
                onClick={() => setRules(rules.map(r => r.id === rule.id ? {...r, active: !r.active} : r))}
                className={`px-10 py-4 rounded-[1.25rem] font-black text-[12px] capitalize tracking-widest transition-all duration-500 border ${rule.active ? 'bg-black text-white/25 border-white/10 hover:border-teal-400 hover:text-teal-400' : 'bg-teal-500 text-black shadow-lg border-teal-400 hover:scale-105'}`}
              >
                {rule.active ? 'Disable' : 'Enable'}
              </button>
              <button className="w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-white/10 hover:text-rose-500 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutomationRules;