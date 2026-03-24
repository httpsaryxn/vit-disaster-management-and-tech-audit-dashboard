"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, ShieldCheck, Wifi, Video, MonitorPlay, ServerIcon, Camera, X } from "lucide-react";

export default function InfrastructurePage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const metrics = [
    { title: "Total Bandwidth", value: "3 Gbps", desc: "Fiber 2Gbps, Voda 500M, Hathway 500M", icon: Network, color: "text-cyan-400" },
    { title: "Firewall / UTM", value: "Sophos XGS", desc: "Core routing & security", icon: ShieldCheck, color: "text-indigo-400" },
    { title: "Access Points", value: "50 Units", desc: "Ruijie mesh & Sophos", icon: Wifi, color: "text-emerald-400" },
    { title: "CCTV Cameras", value: "190 Units", desc: "IP-based surveillance grid", icon: Video, color: "text-amber-400" },
    { title: "Smartboards", value: "44 Units", desc: "Interactive classrooms", icon: MonitorPlay, color: "text-purple-400" }
  ];

  // Placeholder photos array - Replace the local paths with the actual paths once images are extracted from the doc.
  const photos = [
    { name: "D-Link distribution rack with CCTV monitoring above", image: "/evidence/main-rack.png" },
    { name: "Sophos AP — ceiling mount, hardware integration with XGS 4300" , image: "/evidence/sophos.png" },
    { name: "Ruijie indoor AP — ceiling mount, blue LED active, PoEpowered", image: "/evidence/ruijie.png" },
    { name: "Junction Box 10/20/30 — lid open, no labels, domesticwall adapter", image: "/evidence/junction-box.png" },
    { name: "Caged outdoor AP — mesh-protected, semi-open corridor, structural cracks above", image: "/evidence/caged-outdoor-ap.png" },
    { name: " Physical Electrical Infrastructure", image: "/evidence/elec_infr.png" },
    { name: " cable bundles — no conduit, mixed systems,no identification", image: "/evidence/unman_cables.png" },
    { name: "Fire alarm sounder and Caged AP adjacent to it", image: "/evidence/alarm_ap.png" }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 w-full pt-4">
      {/* Fullscreen Image Evidence Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-2 md:p-12 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full h-[60vh] sm:h-[80vh] md:h-full max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-950 flex items-center justify-center isolate"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Bulletproof close button pinned directly inside the image container so it is mathematically impossible to hide under mobile browser edges */}
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 md:top-5 md:right-5 z-[999] p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition-all shadow-[0_0_20px_rgba(239,68,68,0.5)] cursor-pointer active:scale-95"
                title="Close Image"
              >
                <X className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-900/50">
                <Camera className="w-16 h-16 mb-4 opacity-50" />
                <p>Waiting for image upload to: <span className="font-mono text-cyan-400">{selectedImage}</span></p>
              </div>

              <img 
                src={selectedImage} 
                alt="Evidence" 
                className="w-full h-full object-contain relative z-10"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.opacity = '0';
                }}
                onLoad={(e) => {
                  (e.target as HTMLImageElement).style.opacity = '1';
                  (e.target as HTMLImageElement).classList.add('bg-slate-950');
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium mb-2 w-fit">
          <ServerIcon className="w-4 h-4" />
          Hardware Topology
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Infrastructure Components
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
          Current hardware, edge nodes, and central network deployment spread across the campus grid.
        </p>
      </motion.section>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg relative overflow-hidden group hover:bg-white/10 transition-colors"
          >
            <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full blur-[30px] opacity-20 group-hover:opacity-40 transition-opacity bg-current ${item.color}`} />
            <div className="flex items-start justify-between mb-4">
              <span className="text-sm font-medium text-slate-400">{item.title}</span>
              <item.icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-100 mb-1">{item.value}</div>
              <p className="text-xs text-slate-500">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Categorized Hardware Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="space-y-6 pt-6"
      >
        <h2 className="text-2xl font-bold text-slate-200 border-b border-white/10 pb-4">On-Site Equipment Audit Photos</h2>
        <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-6">
          {photos.map((photo, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedImage(photo.image)}
              className="group relative w-full h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10 cursor-pointer"
            >
              <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                <img 
                  src={photo.image} 
                  alt={photo.name} 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-110 group-hover:opacity-70 transition-all duration-700" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${photo.name.charAt(0)}&background=020617&color=38bdf8&size=512`;
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 transition-opacity group-hover:opacity-70" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="text-white font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]" />
                  {photo.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
