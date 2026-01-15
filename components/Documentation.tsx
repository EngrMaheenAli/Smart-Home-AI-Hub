
import React from 'react';

const Documentation: React.FC = () => {
  const hardwareModules = [
    { name: "ESP32-S3", role: "Core Processor", spec: "Dual-core 240MHz", icon: "🧠" },
    { name: "DHT22", role: "Atmospheric", spec: "±2% Humidity Acc.", icon: "🌡️" },
    { name: "MQ-135", role: "Air Quality", spec: "10-1000ppm detection", icon: "🌬️" },
    { name: "PIR AM312", role: "Motion Vector", spec: "100° detection cone", icon: "👣" }
  ];

  const protocols = [
    { id: "01", title: "Mesh Discovery", desc: "Automated node handshake and localized grid registration." },
    { id: "02", title: "Cognitive Sync", desc: "Real-time telemetry uplink to the Gemini intelligence layer." },
    { id: "03", title: "Fail-Safe Logic", desc: "Local execution of critical protocols during uplink latency." }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32 pb-32 animate-in fade-in duration-1000 px-4">
      {/* Hero Section */}
      <header className="relative py-12 sm:py-20 text-center space-y-6 sm:space-y-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full -z-10"></div>
        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-4">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          <span className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em]">Technical Repository v1.0</span>
        </div>
        <h2 className="text-4xl sm:text-7xl font-black text-white tracking-tighter font-display leading-none">
          Habitat <br/><span className="text-teal-400 italic font-thin">Manifest.</span>
        </h2>
        <p className="text-white/30 font-semibold text-sm sm:text-lg max-w-2xl mx-auto capitalize leading-relaxed">
          The architectural blueprint and operational logic governing the <span className="text-white/60">Intelligence for Living</span> ecosystem.
        </p>
      </header>

      {/* Hardware Bento Grid */}
      <section className="space-y-8 sm:space-y-12">
        <div className="flex items-center gap-4">
          <h3 className="text-[10px] font-black text-white/15 capitalize tracking-[0.4em] whitespace-nowrap">Hardware Modules</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {hardwareModules.map((module, i) => (
            <div key={i} className="hyper-glass p-6 sm:p-8 rounded-[2.5rem] border border-white/5 hover:border-teal-500/20 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity text-4xl grayscale">
                {module.icon}
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl mb-6 border border-white/5">
                {module.icon}
              </div>
              <h4 className="text-white font-black text-lg mb-1 tracking-tight">{module.name}</h4>
              <p className="text-teal-400/60 text-[10px] font-bold uppercase tracking-wider mb-4">{module.role}</p>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-[9px] text-white/20 font-bold uppercase">{module.spec}</span>
                <svg className="w-3 h-3 text-white/10 group-hover:text-teal-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7-7 7M5 12h16" /></svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Topology Map */}
      <section className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 hyper-glass p-8 sm:p-12 rounded-[3rem] border border-white/5 relative overflow-hidden group">
          <div className="relative z-10 space-y-10">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">System Topology</h3>
              <p className="text-white/20 font-semibold text-sm">Visualizing the flow of systemic intelligence.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-8 py-10">
              <div className="flex-1 w-full p-6 bg-black/40 rounded-3xl border border-white/5 text-center space-y-4">
                <div className="text-3xl">📡</div>
                <p className="text-[10px] font-black uppercase text-white/30 tracking-widest">Sensor Layer</p>
                <div className="h-1 w-12 bg-teal-500/20 mx-auto rounded-full"></div>
              </div>
              <div className="flex-shrink-0 animate-pulse text-teal-400">
                <svg className="w-6 h-6 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 5l7 7-7 7M5 12h16" /></svg>
              </div>
              <div className="flex-1 w-full p-6 bg-teal-500/5 rounded-3xl border border-teal-500/10 text-center space-y-4 shadow-lg shadow-teal-500/5">
                <div className="text-3xl">🕸️</div>
                <p className="text-[10px] font-black uppercase text-teal-400 tracking-widest">Mesh Network</p>
                <div className="h-1 w-12 bg-teal-500 mx-auto rounded-full"></div>
              </div>
              <div className="flex-shrink-0 animate-pulse text-teal-400">
                <svg className="w-6 h-6 rotate-90 sm:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 5l7 7-7 7M5 12h16" /></svg>
              </div>
              <div className="flex-1 w-full p-6 bg-white/[0.03] rounded-3xl border border-white/10 text-center space-y-4">
                <div className="text-3xl">🧠</div>
                <p className="text-[10px] font-black uppercase text-white/30 tracking-widest">AI Cognition</p>
                <div className="h-1 w-12 bg-white/20 mx-auto rounded-full"></div>
              </div>
            </div>

            <p className="text-white/25 text-sm leading-relaxed max-w-2xl italic">
              "The Environment operates on a modular tri-layer topology, where perception feeds the mesh, and the mesh informs the cognitive engine."
            </p>
          </div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-teal-500/10 blur-[100px] rounded-full group-hover:bg-teal-500/20 transition-all duration-1000"></div>
        </div>

        <div className="space-y-4">
          {protocols.map((protocol, i) => (
            <div key={i} className="hyper-glass p-8 rounded-[2.5rem] border border-white/5 hover:bg-white/[0.04] transition-all group">
              <span className="text-[10px] font-black text-teal-500 uppercase tracking-widest mb-3 block">Protocol {protocol.id}</span>
              <h4 className="text-white font-black text-lg mb-2 tracking-tight capitalize">{protocol.title}</h4>
              <p className="text-white/20 text-xs leading-relaxed font-semibold">{protocol.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deployment & Firmware */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <h3 className="text-[10px] font-black text-white/15 capitalize tracking-[0.4em] whitespace-nowrap">Core Integration</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>

        <div className="bg-white rounded-[3rem] sm:rounded-[4rem] p-8 sm:p-16 text-black overflow-hidden relative shadow-4xl group">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/10 blur-[150px] rounded-full -mr-64 -mt-64"></div>
          
          <div className="relative z-10 grid lg:grid-cols-5 gap-12 sm:gap-20">
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-4">
                <h3 className="text-3xl sm:text-4xl font-black text-black tracking-tighter font-display leading-tight">
                  Industrial <br/>Firmware Base.
                </h3>
                <p className="text-black/50 font-bold text-sm sm:text-base leading-relaxed">
                  The Habitat Core logic provides low-latency bidirectional data streaming between ESP32 nodes and the central command center.
                </p>
              </div>
              
              <ul className="space-y-4">
                {["Opto-isolated relays", "DHT22 precision arrays", "Multi-freq alerts"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-black/40">
                    <div className="w-6 h-6 rounded-lg bg-black/5 flex items-center justify-center text-[10px] text-black">0{idx+1}</div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                 <button className="px-10 py-4 bg-black text-white rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl active:scale-95">Download SDK</button>
              </div>
            </div>

            <div className="lg:col-span-3">
               <div className="bg-slate-950 rounded-[2.5rem] p-6 sm:p-10 font-mono text-xs sm:text-sm leading-relaxed border border-black shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-8 bg-white/5 border-b border-white/5 flex items-center px-6 gap-2">
                    <div className="w-2 h-2 rounded-full bg-rose-500/40"></div>
                    <div className="w-2 h-2 rounded-full bg-amber-500/40"></div>
                    <div className="w-2 h-2 rounded-full bg-teal-500/40"></div>
                    <span className="ml-auto text-[9px] font-black text-white/10 tracking-widest uppercase">HabitatSync.h</span>
                  </div>
                  <pre className="mt-8 text-teal-400/80 selection:bg-teal-500/20 whitespace-pre-wrap">
{`// Habitat Core Logic v1.0.4
#include <HabitatSync.h>

void setup() {
  Habitat.initialize(115200);
  Habitat.setNodeId("MASTER_NODE_01");
  Habitat.setSafetyThreshold(45.0); // Temp C
  
  pinMode(PIN_L1, OUTPUT); 
  Habitat.log("CORE_READY");
}

void loop() {
  // Bidirectional async stream
  Habitat.sync(); 
  
  if (Habitat.motionDetected()) {
    Habitat.triggerEvent(EVENT_PRESENCE);
  }
  
  delay(10);
}`}
                  </pre>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / System Status */}
      <footer className="text-center pt-20">
         <div className="inline-block p-10 bg-white/[0.02] border border-white/5 rounded-[3rem] backdrop-blur-xl">
           <p className="text-white/10 text-[10px] font-black uppercase tracking-[0.5em] mb-4">End of Manifest</p>
           <h4 className="text-white font-black text-xl tracking-tight mb-2 italic font-display">Status: System Nominal</h4>
           <div className="flex justify-center gap-1">
             {[...Array(5)].map((_, i) => (
               <div key={i} className="w-1 h-3 bg-teal-500/20 rounded-full"></div>
             ))}
           </div>
         </div>
      </footer>
    </div>
  );
};

export default Documentation;
