"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Server, ShieldAlert, Map, Sparkles, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "Overview", href: "/", icon: Home },
  { name: "Infrastructure", href: "/infrastructure", icon: Server },
  { name: "Vulnerabilities", href: "/vulnerabilities", icon: ShieldAlert },
  { name: "Campus Map", href: "/campus-map", icon: Map },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Reusable Nav items component mapped to avoid duplication
  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <>
      <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4 px-2">
        Dashboard Modules
      </div>
      {navigation.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClick}
            className="relative group block py-1"
          >
            {isActive && (
              <motion.div 
                layoutId="sidebar-active"
                className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 border border-indigo-500/20 rounded-xl"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            <div className={cn(
              "relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
              isActive 
                ? "text-cyan-300" 
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}>
              <item.icon
                className={cn(
                  "w-5 h-5 transition-transform duration-300",
                  isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "group-hover:scale-110"
                )}
              />
              <span className="font-medium tracking-wide">{item.name}</span>
              
              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-cyan-400 rounded-r-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              )}
            </div>
          </Link>
        );
      })}
    </>
  );

  return (
    <>
      {/* Mobile Top Header (only visible on mobile) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-wide">
            VIT Audit DB
          </span>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-white"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Slide-Out Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="md:hidden fixed top-0 bottom-0 left-0 w-72 bg-slate-950 shadow-[4px_0_24px_rgba(0,0,0,0.8)] border-r border-white/10 z-[70] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span className="text-lg font-bold text-white">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                <NavLinks onClick={() => setIsOpen(false)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (unchanged visually, but refactored to use NavLinks component) */}
      <motion.div 
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="hidden md:flex flex-col h-full w-72 bg-slate-950/40 backdrop-blur-2xl border-r border-white/5 shadow-[4px_0_24px_rgba(0,0,0,0.5)] z-20 shrink-0"
      >
        <div className="flex h-20 items-center justify-between px-6 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-wide">
              VIT Audit DB
            </span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 no-scrollbar">
          <NavLinks />
        </div>
        
        <div className="p-6 border-t border-white/5 shrink-0">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-white/5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-xs font-mono text-slate-400">System Online</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
