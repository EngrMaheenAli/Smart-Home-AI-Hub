
import React from 'react';
import { SensorData, DeviceStatus, DeviceType } from '../types.ts';

interface DashboardProps {
  sensors: SensorData;
  devices: DeviceStatus[];
  toggleDevice: (id: string) => void;
}

const MetricCard: React.FC<{ 
  label: string; 
  value: string | number; 
  unit?: string; 
  icon: string; 
  isOccupancy?: boolean;
}> = ({ label, value, unit, icon, isOccupancy }) => {
  const isStatus = typeof value === 'string';
  const isOccupied = value === 'ACTIVE';
  
  return (
    <div className="hyper-glass group relative p-4 sm:p-5 rounded-3xl transition-all duration-300 hover:bg-white/[0.04] active:scale-[0.98] overflow-hidden border border-white/5 flex flex-col justify-between min-h-[140px] sm:min-h-[160px]">
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.03] flex items-center justify-center text-lg sm:text-xl group-hover:scale-110 transition-transform duration-300 border border-white/5">
            {icon}
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-white/30 tracking-tight capitalize block">{label}</span>
          </div>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-2">
            <span className={`font-black tracking-tight text-white font-display leading-none ${
              isStatus 
                ? 'text-xl sm:text-2xl' 
                : 'text-2xl sm:text-3xl tabular-nums'
            } group-hover:text-teal-400 transition-colors duration-300`}>
              {isOccupancy ? (isOccupied ? 'Secured' : 'Empty') : value}
            </span>
            {unit && <span className="text-sm font-bold text-white/10 lowercase leading-none">{unit}</span>}
          </div>
          
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-black/40 rounded-full border border-white/5">
            <div className={`${isOccupancy ? 'relative flex h-1.5 w-1.5' : 'w-1.5 h-1.5 rounded-full bg-teal-500/40 animate-pulse'}`}>
              {isOccupancy && isOccupied && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              )}
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isOccupancy ? (isOccupied ? 'bg-teal-500' : 'bg-white/10') : 'bg-teal-500/40'}`}></span>
            </div>
            <span className="text-[8px] sm:text-[9px] font-black text-white/20 capitalize tracking-wider">
              {isOccupancy ? (isOccupied ? 'Presence' : 'Safe') : 'Live'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const DeviceControl: React.FC<{ device: DeviceStatus; onToggle: () => void }> = ({ device, onToggle }) => {
  const getIcon = (type: DeviceType) => {
    switch (type) {
      case DeviceType.LIGHT: return '💡';
      case DeviceType.FAN: return '🌀';
      case DeviceType.AC: return '❄️';
      case DeviceType.LOCK: return '🔒';
      case DeviceType.ALARM: return '🚨';
      default: return '⚙️';
    }
  };

  return (
    <div 
      onClick={onToggle}
      className={`group relative cursor-pointer p-4 sm:p-5 rounded-3xl border transition-all duration-300 active:scale-[0.98] overflow-hidden flex flex-col justify-between min-h-[120px] sm:min-h-[140px] ${
        device.isOn 
        ? 'hyper-glass bg-teal-500/[0.06] border-teal-500/30 shadow-lg shadow-teal-500/5' 
        : 'hyper-glass bg-black/40 hover:bg-white/[0.025]'
      }`}
    >
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl transition-all duration-500 ${
          device.isOn 
          ? 'bg-teal-500 text-black shadow-md' 
          : 'bg-white/5 opacity-40'
        }`}>
          {getIcon(device.type)}
        </div>
        
        <div className={`w-9 h-5 rounded-full transition-all duration-300 flex items-center px-1 border ${
          device.isOn ? 'bg-teal-500 border-teal-400' : 'bg-white/5 border-white/10'
        }`}>
          <div className={`w-3 h-3 rounded-full transition-transform duration-300 transform ${
            device.isOn ? 'translate-x-4 bg-black' : 'translate-x-0 bg-white/20'
          }`}></div>
        </div>
      </div>

      <div className="relative z-10">
        <h3 className={`text-sm sm:text-base font-black tracking-tight transition-all duration-300 capitalize ${device.isOn ? 'text-white' : 'text-white/20'}`}>
          {device.name}
        </h3>
        <p className={`text-[8px] sm:text-[9px] font-black capitalize tracking-[0.2em] mt-1.5 ${device.isOn ? 'text-teal-400/60' : 'text-white/5'}`}>
          {device.isOn ? 'Authorized' : 'Standby'}
        </p>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ sensors, devices, toggleDevice }) => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="space-y-10 sm:space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
        <div className="space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
             <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></div>
             <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest">Grid Online</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display capitalize tracking-tighter leading-tight">
            {greeting}, <br/> <span className="text-teal-400 italic font-light">Administrator.</span>
          </h2>
          <p className="text-white/30 font-semibold text-sm sm:text-base max-w-xl leading-relaxed capitalize">
            Core logic stabilized at <span className="text-teal-500/60">0.2ms</span>.
          </p>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6 hyper-glass px-4 sm:px-6 py-3 sm:py-4 rounded-3xl self-start lg:self-center">
           <div className="flex -space-x-2 sm:space-x-[-0.75rem]">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-black bg-slate-900 overflow-hidden relative group transition-all hover:scale-110 hover:z-20 z-10 shadow-lg">
                   <img src={`https://i.pravatar.cc/100?img=${i+45}`} alt="User" className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
              ))}
           </div>
           <div className="h-8 sm:h-10 w-px bg-white/10"></div>
           <div>
              <p className="text-sm sm:text-base font-black text-white tracking-tight capitalize leading-none mb-1">Active Mesh</p>
              <p className="text-[9px] sm:text-[10px] font-black text-teal-500 capitalize tracking-wide">3 Nodes Synced</p>
           </div>
        </div>
      </header>

      <section className="space-y-5 sm:space-y-6">
        <div className="flex items-center gap-4">
          <h3 className="text-[9px] sm:text-[10px] font-black text-white/15 capitalize tracking-[0.4em] whitespace-nowrap">Sensor Telemetry</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
          <MetricCard label="Ambient Temp" value={sensors.temperature} unit="°C" icon="🌡️" />
          <MetricCard label="Vapor Level" value={sensors.humidity} unit="%" icon="💧" />
          <MetricCard label="Spectral Flux" value={sensors.lightLevel.toFixed(0)} unit="lx" icon="☀️" />
          <MetricCard label="Air Integrity" value={sensors.gasLevel} unit="ppm" icon="🌬️" />
          <MetricCard label="Motion Sync" value={sensors.motionDetected ? 'ACTIVE' : 'IDLE'} icon="👣" isOccupancy />
        </div>
      </section>

      <section className="space-y-5 sm:space-y-6">
        <div className="flex items-center gap-4">
          <h3 className="text-[9px] sm:text-[10px] font-black text-white/15 capitalize tracking-[0.4em] whitespace-nowrap">Hardware Sync</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6">
          {devices.map(device => (
            <DeviceControl key={device.id} device={device} onToggle={() => toggleDevice(device.id)} />
          ))}
        </div>
      </section>

      <section className="relative group pt-4">
        <div className="hyper-glass rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 border border-white/5 flex flex-col lg:flex-row items-center gap-8 sm:gap-10 overflow-hidden relative">
          <div className="flex-1 z-10 space-y-4 sm:space-y-6 text-center lg:text-left">
            <div>
              <div className="inline-flex items-center gap-3 px-3 py-1 bg-white/5 rounded-full mb-4 sm:mb-6 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest">Predictive Engine</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-display capitalize tracking-tight leading-tight">
                Systemic <br/><span className="text-teal-400 italic font-thin">Sustainability.</span>
              </h3>
              <p className="text-white/20 font-semibold max-w-lg mt-4 mx-auto lg:mx-0 leading-relaxed text-sm sm:text-base capitalize">
                Significant luminance detected. Reduction can save <span className="text-teal-400 font-black">14%</span> load.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button className="flex-1 sm:flex-none px-6 sm:px-8 py-3 bg-teal-500 text-black rounded-xl font-black text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-teal-400 transition-all active:scale-95">Apply Protocol</button>
              <button className="flex-1 sm:flex-none px-6 sm:px-8 py-3 bg-white/5 text-white/20 rounded-xl font-black text-[10px] sm:text-[11px] uppercase tracking-widest border border-white/10 hover:text-white transition-all active:scale-95">Dismiss</button>
            </div>
          </div>
          
          <div className="hidden lg:flex w-40 h-40 bg-black/50 rounded-3xl items-center justify-center text-6xl shadow-inner border border-white/5 rotate-3 grayscale opacity-10 group-hover:opacity-30 group-hover:rotate-0 transition-all duration-700">
             🤖
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
