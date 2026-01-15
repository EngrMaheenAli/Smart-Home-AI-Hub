
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: (active: boolean) => (
      <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? 'text-teal-400' : 'text-white/20'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    )},
    { id: 'automation', name: 'Smart Logic', icon: (active: boolean) => (
      <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? 'text-teal-400' : 'text-white/20'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )},
    { id: 'analytics', name: 'Efficiency', icon: (active: boolean) => (
      <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? 'text-teal-400' : 'text-white/20'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2z" />
      </svg>
    )},
    { id: 'docs', name: 'Knowledge', icon: (active: boolean) => (
      <svg className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? 'text-teal-400' : 'text-white/20'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
      </svg>
    )}
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative bg-black selection:bg-teal-500/20">
      {/* Sidebar - Desktop Compact */}
      <aside className="hidden md:flex flex-col w-20 lg:w-64 border-r border-white/5 sticky top-0 h-screen py-8 px-4 lg:px-6 z-50 bg-black">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center shrink-0 shadow-lg">
            <span className="text-black font-black text-lg font-display">H</span>
          </div>
          <h1 className="hidden lg:block text-lg font-black tracking-tight text-white font-display leading-none">Habitat</h1>
        </div>

        <nav className="space-y-2 flex-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center justify-center lg:justify-start gap-4 p-3 rounded-xl transition-all duration-200 group active:scale-95 ${
                activeTab === tab.id 
                ? 'bg-white/[0.08] text-white shadow-md' 
                : 'hover:bg-white/[0.03] text-white/30'
              }`}
            >
              <div className={`transition-all duration-200 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {tab.icon(activeTab === tab.id)}
              </div>
              <span className={`hidden lg:block font-bold text-[13px] capitalize tracking-wide ${activeTab === tab.id ? 'text-white' : 'text-white/20 group-hover:text-white/50'}`}>
                {tab.name}
              </span>
            </button>
          ))}
        </nav>

        <div className="hidden lg:block mt-auto pt-4 border-t border-white/5">
          <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_8px_#14b8a6]"></div>
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Active</span>
            </div>
            <p className="text-[11px] font-medium text-white/10 leading-relaxed capitalize">Syncing mesh data.</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <div className="container-px py-6 sm:py-8 lg:py-12 max-w-[1400px] w-full mx-auto">
          {children}
        </div>

        {/* Floating Mobile Nav Dock */}
        <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-black/60 backdrop-blur-2xl rounded-2xl px-6 flex justify-between items-center z-[100] border border-white/10 shadow-2xl shadow-black">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 transition-all active:scale-90 ${activeTab === tab.id ? 'text-teal-400' : 'text-white/20'}`}
            >
              <div className={`${activeTab === tab.id ? 'scale-110 -translate-y-1' : ''} transition-all duration-300`}>
                {tab.icon(activeTab === tab.id)}
              </div>
              <span className="text-[9px] font-bold capitalize tracking-tight">{tab.name}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default Layout;
