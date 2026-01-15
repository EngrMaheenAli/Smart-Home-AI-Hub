import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'warning';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const variants = {
    success: { bg: 'bg-teal-600', icon: '✨', label: 'Success' },
    info: { bg: 'bg-slate-900', icon: '💎', label: 'System' },
    warning: { bg: 'bg-amber-600', icon: '⚡', label: 'Alert' }
  };

  const active = variants[type];

  return (
    <div className={`fixed top-12 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-5 px-10 py-5 rounded-[2.5rem] text-white font-bold shadow-2xl animate-in slide-in-from-top-12 duration-700 backdrop-blur-xl ${active.bg}`}>
      <span className="text-2xl">{active.icon}</span>
      <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 leading-none mb-1">{active.label}</span>
        <span className="text-xs tracking-wide uppercase">{message}</span>
      </div>
    </div>
  );
};

export default Toast;