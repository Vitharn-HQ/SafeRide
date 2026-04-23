import React, { useState } from 'react';
import { Shield, Eye, AlertTriangle, Gauge, Bell, Map, Settings, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [alert, setAlert] = useState("Normal");
  const [eyeIndex, setEyeIndex] = useState(0.24);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-400 p-8 font-sans overflow-hidden">
      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30">
            <Shield className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Safe<span className="text-red-500">Ride</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AI Driver Assistance</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Activity size={14} className="text-red-400" /> System: Engaged
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 glass-card p-12 border-red-500/10 min-h-[500px] flex flex-col items-center justify-center gap-12 bg-gradient-to-br from-red-500/5 to-transparent">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.05, 1], rotate: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-64 h-64 border-4 border-red-500/20 rounded-full flex items-center justify-center"
            >
              <Eye size={120} className={eyeIndex > 0.6 ? "text-red-500" : "text-white/20"} />
            </motion.div>
            {eyeIndex > 0.6 && (
              <motion.div 
                animate={{ opacity: [0.2, 0.8, 0.2] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="absolute inset-0 bg-red-600/20 rounded-full blur-3xl"
              ></motion.div>
            )}
          </div>
          
          <div className="text-center">
            <h2 className="text-4xl font-black text-white mb-4 tracking-tighter uppercase">
              {eyeIndex > 0.6 ? "DROWSINESS DETECTED" : "DRIVER FOCUSED"}
            </h2>
            <div className="flex items-center gap-4 justify-center">
              <span className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">Index: {eyeIndex}</span>
              <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${eyeIndex > 0.6 ? 'bg-red-500 text-white' : 'bg-green-500/20 text-green-400'}`}>
                {eyeIndex > 0.6 ? 'CRITICAL' : 'SAFE'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-8 bg-white/2 border-white/5 flex flex-col gap-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Vehicle Stats</h3>
            <div className="space-y-6">
              {[
                { label: 'Speed', value: '72 KM/H', icon: <Gauge /> },
                { label: 'Lane Stability', value: '96%', icon: <Map /> },
                { label: 'Fatigue Alerts', value: '02', icon: <Bell /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-slate-500">
                    {item.icon} <span className="text-[10px] font-bold uppercase">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 bg-red-500/5 border-red-500/20 flex-1 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-red-400">
              <AlertTriangle size={20} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Active Warning</h3>
            </div>
            <p className="text-sm text-red-200/70 leading-relaxed italic">
              "System has detected repetitive eye closures. We recommend taking a break at the nearest rest stop (1.2 KM)."
            </p>
            <button className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold text-sm hover:bg-red-700 transition shadow-lg shadow-red-600/20">
              ACKNOWLEDGE ALERT
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em]">
        SafeRide AI • Automotive Safety Standard • 2026
      </footer>
    </div>
  );
}

export default App;
