"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CalendarClock, Target, AlertTriangle } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 w-full pt-4">
      {/* Header Area */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-2 w-fit">
          <ShieldCheck className="w-4 h-4" />
          Final Technical Audit Report
        </div>
        <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500 drop-shadow-sm">
          Disaster Recovery &<br />Network Analysis
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
          Comprehensive evaluation of core infrastructure. Identifying vulnerabilities, proposing solutions, and outlining critical upgrade paths.
        </p>
      </motion.section>

      {/* Grid Layout for Top Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Report Details Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1 p-6 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-400" />
            Audit Parameters
          </h3>
          
          <div className="space-y-6 relative z-10">
            <div>
              <div className="text-sm font-medium text-slate-500 mb-1">Institution</div>
              <div className="text-slate-200 font-semibold text-lg">Vidyalankar Institute of Technology</div>
              <div className="text-sm text-slate-400 mt-0.5">Wadala, Mumbai - Maharashtra</div>
            </div>
            
            <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
            
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <CalendarClock className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Date</div>
                <div className="text-slate-200 font-medium">24 March 2026</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Problem Statement Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-red-500/10 via-orange-500/5 to-slate-900/40 backdrop-blur-xl border border-red-500/20 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <AlertTriangle className="w-48 h-48 text-red-500 rotate-12" />
          </div>

          <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6" />
            Problem Statement
          </h2>
          <p className="text-slate-300 leading-relaxed text-lg relative z-10 font-medium">
            The disaster recovery component focuses on the network and IT infrastructure—the <span className="text-white bg-red-500/20 px-2 py-0.5 rounded">circulatory system</span> of the institution. 
          </p>
          <p className="text-slate-400 leading-relaxed mt-4 relative z-10">
            When it fails, attendance, ERP, smartboards, and admin operations completely halt. This project accurately identifies what currently exists, what remains critically vulnerable, and outlines the precise steps required to recover operations swiftly and effectively.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 relative z-10">
            {["Physical Campus Survey", "Server Room Visits", "NBA Document Analysis"].map((tag, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full text-sm font-medium bg-red-500/10 text-red-300 border border-red-500/20">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Hero Image / Map Placeholder */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="w-full h-96 rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-md flex items-center justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2668&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        
        <div className="relative z-10 text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 mb-2 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            <Target className="w-8 h-8 text-cyan-400" />
          </div>
          <h3 className="text-2xl font-bold text-white tracking-wide">Campus Wide Architecture Diagram</h3>
          <p className="text-slate-400 text-sm max-w-sm mx-auto">Interactive node visualization pending integration with final network mapping tool.</p>
        </div>
      </motion.div>
    </div>
  );
}
