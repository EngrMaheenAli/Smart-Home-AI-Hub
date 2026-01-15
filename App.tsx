
import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout.tsx';
import Dashboard from './components/Dashboard.tsx';
import AutomationRules from './components/AutomationRules.tsx';
import EnergyAnalytics from './components/EnergyAnalytics.tsx';
import Documentation from './components/Documentation.tsx';
import Toast from './components/Toast.tsx';
import { INITIAL_SENSORS, INITIAL_DEVICES } from './constants.ts';
import { SensorData, DeviceStatus, Modality, DeviceType } from './types.ts';
import { getSmartResponse } from './services/geminiService.ts';
import { GoogleGenAI, Type } from "@google/genai";

// Audio Helper Functions
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sensors, setSensors] = useState<SensorData>(INITIAL_SENSORS);
  const [devices, setDevices] = useState<DeviceStatus[]>(INITIAL_DEVICES);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [showSimControls, setShowSimControls] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info' | 'warning'} | null>(null);

  // Live Voice State
  const [isLiveActive, setIsLiveActive] = useState(false);
  const sessionRef = useRef<any>(null);
  const audioContextInRef = useRef<AudioContext | null>(null);
  const audioContextOutRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Function to perform the actual hardware change
  const executeDeviceAction = (deviceName: string, targetState: boolean) => {
    let affectedCount = 0;
    setDevices(prev => prev.map(d => {
      const matchByName = d.name.toLowerCase().includes(deviceName.toLowerCase());
      const matchByType = deviceName.toLowerCase().includes(d.type.toLowerCase()) || d.type.toLowerCase().includes(deviceName.toLowerCase());
      
      if (matchByName || matchByType) {
        if (d.isOn !== targetState) {
          affectedCount++;
          return { ...d, isOn: targetState };
        }
      }
      return d;
    }));
    
    if (affectedCount > 0) {
      showToast(`Action: ${deviceName} set to ${targetState ? 'ON' : 'OFF'}`, 'success');
      return "Success: Device updated.";
    }
    return "Action redundant: Device already in that state or not found.";
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => ({
        ...prev,
        temperature: +(prev.temperature + (Math.random() * 0.2 - 0.1)).toFixed(1),
        lightLevel: Math.max(0, Math.min(1000, prev.lightLevel + (Math.random() * 12 - 6))),
      }));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    setToast({ message, type });
  };

  const toggleDevice = (id: string) => {
    setDevices(prev => prev.map(d => {
      if (d.id === id) {
        const newState = !d.isOn;
        showToast(`${d.name} ${newState ? 'Synchronized' : 'Offline'}`, newState ? 'success' : 'info');
        return { ...d, isOn: newState };
      }
      return d;
    }));
  };

  const handleAiChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setIsAiLoading(true);
    const prompt = chatInput;
    setChatInput('');
    
    const response = await getSmartResponse(prompt, devices, sensors);
    setAiResponse(response || "Quantum query failure. Try again.");
    setIsAiLoading(false);
    
    // Text fallback logic
    const lower = prompt.toLowerCase();
    if (lower.includes("on") || lower.includes("off") || lower.includes("open") || lower.includes("close")) {
      const state = lower.includes("on") || lower.includes("open");
      if (lower.includes("light")) executeDeviceAction("light", state);
      if (lower.includes("fan")) executeDeviceAction("fan", state);
      if (lower.includes("ac")) executeDeviceAction("ac", state);
      if (lower.includes("door")) executeDeviceAction("door", state);
    }
  };

  const stopVoiceSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextInRef.current) {
      audioContextInRef.current.close();
      audioContextInRef.current = null;
    }
    if (audioContextOutRef.current) {
      audioContextOutRef.current.close();
      audioContextOutRef.current = null;
    }
    activeSourcesRef.current.forEach(s => s.stop());
    activeSourcesRef.current.clear();
    setIsLiveActive(false);
    showToast("Voice Hub Offline", "info");
  };

  const startVoiceSession = async () => {
    try {
      setIsLiveActive(true);
      showToast("Initializing Voice Hub...", "success");

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      audioContextInRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      audioContextOutRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const outNode = audioContextOutRef.current.createGain();
      outNode.connect(audioContextOutRef.current.destination);

      const controlDeviceTool = {
        name: 'control_device',
        parameters: {
          type: Type.OBJECT,
          description: 'Turn a smart home device on or off.',
          properties: {
            deviceName: { type: Type.STRING, description: 'The name or type of the device (e.g., light, fan, AC, door, alarm).' },
            targetState: { type: Type.BOOLEAN, description: 'True to turn ON or unlock/activate, False to turn OFF or lock/deactivate.' },
          },
          required: ['deviceName', 'targetState'],
        },
      };

      const deviceContext = devices.map(d => `${d.name} (Type: ${d.type}, Current: ${d.isOn ? 'ON' : 'OFF'})`).join(', ');

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = audioContextInRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextInRef.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              sessionPromise.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };

            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextInRef.current!.destination);
          },
          onmessage: async (message) => {
            if (message.toolCall) {
              for (const fc of message.toolCall.functionCalls) {
                if (fc.name === 'control_device') {
                  const { deviceName, targetState } = fc.args as any;
                  const result = executeDeviceAction(deviceName, targetState);
                  
                  sessionPromise.then(session => {
                    session.sendToolResponse({
                      functionResponses: {
                        id: fc.id,
                        name: fc.name,
                        response: { result },
                      }
                    });
                  });
                }
              }
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const outCtx = audioContextOutRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
              const source = outCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outNode);
              source.addEventListener('ended', () => activeSourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              activeSourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              activeSourcesRef.current.forEach(s => s.stop());
              activeSourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error('Voice Hub Error:', e);
            stopVoiceSession();
          },
          onclose: () => setIsLiveActive(false)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          tools: [{ functionDeclarations: [controlDeviceTool] }],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: `You are the Habitat Smart Home Assistant. 
          Current Device Status: ${deviceContext}. 
          When a user wants to control a device, ALWAYS use the 'control_device' tool. 
          Respond naturally but briefly after performing the action.`,
        },
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Failed to start voice:", err);
      setIsLiveActive(false);
      showToast("Mic Access Required", "warning");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard sensors={sensors} devices={devices} toggleDevice={toggleDevice} />;
      case 'automation': return <AutomationRules />;
      case 'analytics': return <EnergyAnalytics />;
      case 'docs': return <Documentation />;
      default: return <Dashboard sensors={sensors} devices={devices} toggleDevice={toggleDevice} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="relative">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

        <div className="fixed top-4 right-4 sm:top-8 sm:right-8 z-[200]">
          <button 
            onClick={() => setShowSimControls(!showSimControls)}
            className={`flex items-center gap-3 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] transition-all border shadow-2xl active:scale-95 ${
              showSimControls 
              ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-teal-500/20' 
              : 'bg-white/5 text-white border-white/10 hover:bg-white/10 backdrop-blur-3xl'
            }`}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            <span className="hidden sm:inline">Engine Params</span>
          </button>
          
          {showSimControls && (
            <div className="mt-3 hyper-glass p-8 sm:p-10 rounded-3xl sm:rounded-[2.5rem] border border-white/10 w-72 sm:w-80 md:w-96 animate-in fade-in slide-in-from-top-4 shadow-3xl fixed right-4 sm:right-8">
              <div className="flex justify-between items-center mb-8">
                 <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Overrides</h4>
                 <button onClick={() => setShowSimControls(false)} className="text-slate-500 hover:text-white p-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              <div className="space-y-8">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Temp Delta</span>
                    <span className="text-teal-400">{sensors.temperature}°C</span>
                  </div>
                  <input type="range" min="15" max="40" step="0.5" value={sensors.temperature} onChange={(e) => setSensors({...sensors, temperature: Number(e.target.value)})} className="w-full" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Humidity</span>
                    <span className="text-teal-400">{sensors.humidity}%</span>
                  </div>
                  <input type="range" min="0" max="100" step="1" value={sensors.humidity} onChange={(e) => setSensors({...sensors, humidity: Number(e.target.value)})} className="w-full" />
                </div>
                <button 
                  onClick={() => setSensors(prev => ({ ...prev, motionDetected: !prev.motionDetected }))}
                  className={`w-full py-4 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${sensors.motionDetected ? 'bg-rose-500 text-white shadow-lg' : 'bg-white/5 text-white/30 border border-white/5'}`}
                >
                  {sensors.motionDetected ? 'Clear Motion Signal' : 'Trigger Motion Vector'}
                </button>
              </div>
            </div>
          )}
        </div>

        {renderContent()}

        {/* AI Command Center */}
        <div className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] sm:bottom-10 left-0 right-0 px-4 sm:px-6 z-[150] flex flex-col items-center gap-4 pointer-events-none">
          {aiResponse && !isLiveActive && (
            <div className="pointer-events-auto w-full max-w-2xl hyper-glass text-white rounded-3xl shadow-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 mb-3">
              <button onClick={() => setAiResponse(null)} className="absolute top-4 right-4 text-white/20 hover:text-teal-400 p-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg></button>
              <div className="flex items-center gap-2 mb-3"><div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div><span className="text-[8px] font-black uppercase tracking-[0.3em] text-teal-400">Habitat Response</span></div>
              <p className="text-base sm:text-xl font-black italic text-slate-100 font-display">"{aiResponse}"</p>
            </div>
          )}

          <div className="pointer-events-auto flex items-stretch gap-3 w-full max-w-3xl h-14 sm:h-16">
            <form onSubmit={handleAiChat} className="flex-1 flex items-center bg-black/80 backdrop-blur-3xl p-2 rounded-2xl shadow-3xl border border-white/10 transition-all">
              <input 
                type="text" 
                placeholder={isLiveActive ? "VOICE ENGINE ENGAGED..." : "ENTER COMMAND..."} 
                value={chatInput} 
                disabled={isLiveActive} 
                onChange={(e) => setChatInput(e.target.value)} 
                className="flex-1 bg-transparent px-4 sm:px-6 focus:outline-none text-xs sm:text-sm font-black text-white placeholder:text-white/10 uppercase tracking-widest" 
              />
              <button 
                type="submit" 
                disabled={isAiLoading || isLiveActive} 
                className={`h-10 w-10 sm:h-12 sm:w-12 rounded-xl flex items-center justify-center shrink-0 transition-all ${isAiLoading || isLiveActive ? 'opacity-20' : 'bg-white/5 text-white hover:bg-white/10 hover:scale-105 active:scale-95'}`}
              >
                {isAiLoading ? <div className="w-4 h-4 border-2 border-teal-500/20 border-t-teal-500 rounded-full animate-spin"></div> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M14 5l7 7-7 7M5 12h16" /></svg>}
              </button>
            </form>
            
            <button 
              onClick={isLiveActive ? stopVoiceSession : startVoiceSession}
              className={`aspect-square h-full rounded-2xl flex items-center justify-center shrink-0 transition-all shadow-2xl border -translate-y-[1px] ${isLiveActive ? 'bg-rose-500 border-rose-400 text-white animate-pulse' : 'bg-teal-500 border-teal-400 text-slate-950 hover:scale-105 active:scale-95'}`}
            >
              {isLiveActive ? (
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
              ) : (
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
