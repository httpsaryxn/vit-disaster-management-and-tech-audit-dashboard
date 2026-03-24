"use client";

import { motion } from "framer-motion";
import { Navigation2, Wifi, Zap, ServerIcon } from "lucide-react";

export default function CampusMapPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] space-y-6 w-full max-w-7xl mx-auto pt-4 relative">
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4 shrink-0"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-2 w-fit">
          <Navigation2 className="w-4 h-4" />
          Interactive Geospatial View
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Campus Map Mapping
        </h1>
      </motion.section>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 w-full rounded-3xl bg-slate-950/50 backdrop-blur-xl border border-white/10 relative overflow-hidden flex flex-col items-center justify-center p-8 group shadow-2xl min-h-[400px]"
      >
        {/* Animated Cyber Grid */}
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_70%,transparent_100%)] opacity-30 group-hover:scale-105 transition-transform duration-1000" />
        
        {/* Glowing Node Points (Simulated Map markers) */}
        <div className="absolute top-[30%] left-[30%] w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,1)] animate-ping" />
        <div className="absolute top-[45%] right-[40%] w-3 h-3 rounded-full bg-red-500 shadow-[0_0_20px_rgba(239,68,68,1)] animate-ping" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-[20%] left-[50%] w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,1)] animate-ping" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-lg p-10 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-white/10">
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-xl animate-pulse" />
            <Navigation2 className="w-16 h-16 text-indigo-400 relative z-10" />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Live Map Offline</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Geospatial blueprint rendering suspended. Awaiting coordinate integration with the central database to project live node status.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Wifi className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">50 APs</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <ServerIcon className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">Core Rack</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">UPS Hubs</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
