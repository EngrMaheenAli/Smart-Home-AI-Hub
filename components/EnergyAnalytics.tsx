import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ENERGY_HISTORY } from '../constants';

const EnergyAnalytics: React.FC = () => {
  const stats = [
    { label: 'Total consumption', value: '12.4', unit: 'kWh', change: '-8%', trend: 'down' },
    { label: 'Projected cost', value: '$4.12', unit: 'USD', change: '+2%', trend: 'up' },
    { label: 'Peak cycle hour', value: '20:00', unit: 'UTC', change: 'Stable', trend: 'neutral' },
  ];

  return (
    <div className="space-y-12 lg:space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-[1200px] mx-auto">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full">
             <div className="w-2 h-2 rounded-full bg-teal-500"></div>
             <span className="text-[10px] font-bold text-teal-400 capitalize tracking-widest">Efficiency Pulse</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight font-display capitalize leading-tight">Systemic <br/> Efficiency</h2>
          <p className="text-white/25 font-semibold text-base max-w-2xl capitalize leading-relaxed">Structural load monitoring across nodes.</p>
        </div>
        
        <div className="flex gap-2 bg-white/[0.02] p-1.5 rounded-xl border border-white/5 shrink-0">
           <button className="px-5 py-2.5 bg-white/[0.01] rounded-lg text-[10px] font-black capitalize tracking-widest text-white/20 hover:text-white transition-all">Day</button>
           <button className="px-5 py-2.5 bg-teal-500 rounded-lg text-[10px] font-black capitalize tracking-widest text-black shadow-md">Week</button>
           <button className="px-5 py-2.5 bg-white/[0.01] rounded-lg text-[10px] font-black capitalize tracking-widest text-white/20 hover:text-white transition-all">Month</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {stats.map(stat => (
          <div key={stat.label} className="hyper-glass p-6 rounded-[2rem] border border-white/5 hover:bg-white/[0.04] transition-all group active-elastic min-h-[160px] flex flex-col justify-between">
            <p className="text-white/10 text-[10px] font-bold capitalize tracking-[0.2em] mb-6">{stat.label}</p>
            <div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className={`text-4xl font-black tracking-tighter text-white font-display tabular-nums group-hover:text-teal-400 transition-colors`}>{stat.value}</span>
                <span className="text-white/10 font-black text-base capitalize">{stat.unit}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-black capitalize tracking-widest ${
                  stat.trend === 'down' ? 'text-teal-500' : stat.trend === 'up' ? 'text-rose-500' : 'text-white/10'
                }`}>
                  {stat.change} <span className="opacity-30">variance</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hyper-glass p-6 lg:p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 relative z-10 gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-black text-white tracking-tight capitalize font-display">Grid flux analysis</h3>
            <p className="text-white/20 font-semibold text-xs capitalize tracking-wide">Telemetry performance across localized endpoints.</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-black/60 rounded-full border border-white/5 shadow-md shrink-0">
             <div className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></div>
             <span className="text-[10px] font-bold text-teal-400 capitalize tracking-widest">Live Stream</span>
          </div>
        </div>
        
        <div className="h-[300px] w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ENERGY_HISTORY}>
              <defs>
                <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="rgba(255,255,255,0.01)" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'rgba(255,255,255,0.1)', fontSize: 10, fontWeight: 700}} 
                dy={15} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'rgba(255,255,255,0.1)', fontSize: 10, fontWeight: 700}} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.95)', 
                  borderRadius: '1rem', 
                  border: '1px solid rgba(255,255,255,0.05)', 
                  padding: '1rem',
                  backdropFilter: 'blur(10px)'
                }}
                itemStyle={{ color: '#2DD4BF', fontWeight: '800', fontSize: '12px' }}
                labelStyle={{ color: 'rgba(255,255,255,0.3)', marginBottom: '0.25rem', fontWeight: '800', fontSize: '10px' }}
              />
              <Area 
                type="monotone" 
                dataKey="consumption" 
                stroke="#2DD4BF" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorConsumption)" 
                strokeLinecap="round" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-20">
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-10 text-black shadow-xl relative overflow-hidden group active-elastic">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[80px] rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10 space-y-8">
            <h4 className="text-black font-black flex items-center gap-3 capitalize tracking-[0.2em] text-[10px] opacity-40">
               <span className="text-3xl">🌱</span> Smart Tips
            </h4>
            <p className="text-black leading-tight font-black text-3xl tracking-tighter capitalize">
              Shift cycles <br/>to <span className="italic underline decoration-teal-500 decoration-[4px] underline-offset-[8px]">10:00 AM daily.</span> 
            </p>
            <p className="text-black/50 font-bold max-w-sm text-base capitalize leading-relaxed">
              Align usage with solar peak.
            </p>
            <button className="px-8 py-3.5 bg-black text-white rounded-xl font-black text-[11px] capitalize tracking-widest hover:bg-slate-900 transition-all shadow-lg">Authorize Schedule</button>
          </div>
        </div>

        <div className="hyper-glass p-8 lg:p-10 rounded-[2.5rem] border border-white/5 flex flex-col justify-between">
          <h4 className="font-bold text-white/10 mb-8 capitalize tracking-[0.4em] text-[10px]">
             Load metrics
          </h4>
          <div className="space-y-6">
            {[
              { label: 'Thermal sector', percent: 45, color: 'bg-teal-500' },
              { label: 'Lumen grid', percent: 15, color: 'bg-white/30' },
              { label: 'Hardware', percent: 25, color: 'bg-white/10' },
              { label: 'Standby', percent: 15, color: 'bg-slate-900' },
            ].map(item => (
              <div key={item.label} className="space-y-3">
                <div className="flex justify-between text-[11px] font-bold capitalize tracking-wide">
                  <span className="text-white/20">{item.label}</span>
                  <span className="text-white">{item.percent}%</span>
                </div>
                <div className="h-2 bg-black/60 rounded-full overflow-hidden border border-white/5">
                  <div className={`h-full ${item.color} rounded-full transition-all duration-1000 shadow-inner`} style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyAnalytics;