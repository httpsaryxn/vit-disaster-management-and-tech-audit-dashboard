"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, CheckCircle2, ShieldBan, Camera, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

type SolutionTier = { name: string; cost: string; items: string[] };

type Vulnerability = {
  id: number;
  title: string;
  sev: "critical" | "high" | "medium";
  t1: SolutionTier; t2: SolutionTier; t3: SolutionTier;
  image?: string; // Optional evidence image path
};

const vulnerabilities: Vulnerability[] = [
  { id: 1, title: "Predictable WiFi Passwords", sev: "critical", image: "/evidence/wifi-passwords.jpg", t1: { name: "MAC Binding", cost: "₹0", items: ["Implement Student-set passwords", "Bind MAC addresses", "Sophos config change"] }, t2: { name: "OTP 2FA", cost: "₹10k/yr", items: ["Integrate Sophos with RADIUS", "SMS/Email OTP for login", "Eliminates password sharing"] }, t3: { name: "Complexity Rules", cost: "₹0", items: ["Force immediate reset", "Require special chars", "Expire passwords 6mo"] } },
  { id: 2, title: "Exposed Live MCB Panel", sev: "critical", image: "/evidence/mcb-panel.jpg", t1: { name: "IP54 Enclosure", cost: "₹5,000", items: ["Lockable metal housing", "Install ELCB for safety", "Weatherproof protection"] }, t2: { name: "Smart PDU System", cost: "₹30,000", items: ["Dedicated network circuit", "Remote voltage monitor", "App-based power cycling"] }, t3: { name: "Safety Signage", cost: "₹200", items: ["Rigid temporary cover", "High-voltage signs", "Restrict access immediately"] } },
  { id: 3, title: "Unsecured Junction Boxes", sev: "high", image: "/evidence/junction-boxes.jpg", t1: { name: "Labelled Enclosures", cost: "₹25,000", items: ["Lockable tamper-proof box", "Full cable labeling", "Surge-protected adapters"] }, t2: { name: "Structured Cabling", cost: "₹1.5L", items: ["Full PVC ceiling runs", "Patch panels in cabinets", "Interference-free routing"] }, t3: { name: "Zip-Tie Security", cost: "₹100", items: ["Zip-tie open lids shut", "Color-coded tape for ID", "Basic cable organization"] } },
  { id: 4, title: "ISP Bandwidth Imbalance", sev: "high", image: "/evidence/isp-imbalance.jpg", t1: { name: "Contract Rebalance", cost: "₹0", items: ["Renegotiate to 1:1:1 split", "Equal-weight load balancing", "Increase failover redundancy"] }, t2: { name: "SD-WAN Routing", cost: "₹20,000", items: ["Intelligent traffic steering", "Prioritize ERP traffic", "Automatic per-app failover"] }, t3: { name: "Manual Priority", cost: "₹0", items: ["Set explicit Sophos failover", "Document manual shift", "Test failover monthly"] } },
  { id: 5, title: "Shared Physical ISP Path", sev: "medium", image: "/evidence/isp-path.jpg", t1: { name: "Route Diversification", cost: "₹0", items: ["Request separate entry", "Verify underground ducts", "Formal request to ISPs"] }, t2: { name: "5G Cellular Backup", cost: "₹25,000", items: ["Wireless 5G failover", "Zero duct dependence", "Independent power source"] }, t3: { name: "Path Documentation", cost: "₹0", items: ["Map physical cable entry", "Photo-log duct locations", "Identify single point fail"] } },
  { id: 6, title: "Unknown UPS Battery Age", sev: "high", image: "/evidence/ups-battery.jpg", t1: { name: "Load Testing", cost: "₹10,000", items: ["Verify actual vs rated", "3-year replacement cycle", "Annual physical inspections"] }, t2: { name: "Online UPS + ATS", cost: "₹4.0L", items: ["Zero-ms switchover", "Auto-Transfer Switch", "Cloud battery health"] }, t3: { name: "Status Audit", cost: "₹0", items: ["Record replacement dates", "Log backup capacity", "Label every battery unit"] } },
  { id: 7, title: "Damaged Enclosures", sev: "critical", image: "/evidence/damaged-enclosures.jpg", t1: { name: "Unit Replacement", cost: "₹8,000", items: ["Replace corroded mesh", "Inspect internal boards", "Moisture-sealed housing"] }, t2: { name: "Campus Audit", cost: "Labor", items: ["Audit 50+ AP boxes", "Replace legacy enclosures", "Standardized mounting"] }, t3: { name: "Hazard Isolation", cost: "₹100", items: ["Cordon off area", "Disconnect non-essential", "Warning labels"] } },
  { id: 8, title: "Consumer Web Hosting", sev: "high", image: "/evidence/web-hosting.jpg", t1: { name: "AWS CloudFront", cost: "₹1.5k/mo", items: ["Migrate to S3/EC2", "Enable CloudFront CDN", "Enterprise SLA"] }, t2: { name: "Full WAF Protection", cost: "₹4k/mo", items: ["AWS Shield for DDoS", "Web Application Firewall", "Automated threat block"] }, t3: { name: "Cloudflare Free", cost: "₹0", items: ["Proxy DNS via Cloudflare", "Basic DDoS mitigation", "Content caching"] } },
  { id: 9, title: "11-Year-Old CPU (Impartus)", sev: "critical", image: "/evidence/old-cpu.jpg", t1: { name: "13th Gen Upgrade", cost: "₹1.2L", items: ["Modern Rack Server", "32GB RAM / 16TB Space", "Handles 40+ streams"] }, t2: { name: "RAID-6 Media Server", cost: "₹4.0L", items: ["Enterprise Dual-Xeon", "Redundant storage RAID-6", "ECC memory zero crash"] }, t3: { name: "Network Isolation", cost: "₹0", items: ["Move to isolated VLAN", "Block lateral traffic", "Minimize exploit risk"] } },
  { id: 10, title: "CCTV VLAN Isolation", sev: "high", image: "/evidence/cctv-vlan.jpg", t1: { name: "Dedicated VLAN", cost: "₹0", items: ["Separate camera from net", "Firewall rules for NVR", "Block outbound internet"] }, t2: { name: "Firmware Audit", cost: "Labor", items: ["Bulk password reset", "Update camera firmware", "Bi-annual security scan"] }, t3: { name: "Isolation Check", cost: "₹0", items: ["Verify VLAN config", "Nmap scan for rogues", "Document IP ranges"] } },
];

const severityConfig = {
  critical: { color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", glow: "shadow-[0_0_15px_rgba(239,68,68,0.2)]", glowHover: "hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]" },
  high: { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", glow: "shadow-[0_0_15px_rgba(245,158,11,0.15)]", glowHover: "hover:shadow-[0_0_25px_rgba(245,158,11,0.3)]" },
  medium: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", glow: "shadow-[0_0_15px_rgba(16,185,129,0.1)]", glowHover: "hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]" }
};

export default function VulnerabilitiesPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="max-w-[1600px] mx-auto space-y-12 w-full pt-4">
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
              {/* Note: This assumes images are in public/evidence/. If not found, it shows an empty state until the user adds them. */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-900/50">
                <Camera className="w-16 h-16 mb-4 opacity-50" />
                <p>Waiting for image upload to: <span className="font-mono text-cyan-400">{selectedImage}</span></p>
              </div>

              {/* Using standard img tag to avoid Next.js Image loader errors for missing local files during development */}
              <img 
                src={selectedImage} 
                alt="Evidence" 
                className="w-full h-full object-contain relative z-10"
                onError={(e) => {
                  // Hide the broken image icon if image is not actually present yet
                  (e.target as HTMLImageElement).style.opacity = '0';
                }}
                onLoad={(e) => {
                  (e.target as HTMLImageElement).style.opacity = '1';
                  (e.target as HTMLImageElement).classList.add('bg-slate-950'); // hide the error state behind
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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-medium mb-2 w-fit">
          <ShieldAlert className="w-4 h-4" />
          Threat Intelligence
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Vulnerabilities & Solutions
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
          Critical faults isolated across the grid. Select a mitigation tier for immediate remediation analysis.
        </p>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
        {vulnerabilities.map((vuln, i) => (
          <VulnerabilityCard 
            key={vuln.id} 
            vuln={vuln} 
            index={i} 
            onImageClick={(imgPath) => setSelectedImage(imgPath)}
          />
        ))}
      </div>
    </div>
  );
}

function VulnerabilityCard({ vuln, index, onImageClick }: { vuln: Vulnerability, index: number, onImageClick: (img: string) => void }) {
  const [activeTab, setActiveTab] = useState<'t1' | 't2' | 't3'>('t1');
  const conf = severityConfig[vuln.sev];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className={cn(
        "flex flex-col h-[380px] rounded-3xl backdrop-blur-xl border border-white/10 bg-slate-900/40 overflow-hidden group transition-all relative",
        conf.glow, conf.glowHover
      )}
    >
      <div className={cn("px-5 py-4 border-b border-white/5 shrink-0 relative", conf.bg)}>
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            FA-{vuln.id.toString().padStart(2, '0')}
            {vuln.image && (
              <button 
                onClick={() => onImageClick(vuln.image!)}
                className="hover:text-cyan-400 transition-colors flex items-center justify-center p-1 rounded-md hover:bg-white/10"
                title="View Evidence Image"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            )}
          </span>
          <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border", conf.border, conf.color, conf.bg)}>
            {vuln.sev}
          </span>
        </div>
        <h3 className="text-lg font-bold text-slate-100 flex items-start gap-2 leading-tight">
          <ShieldBan className={cn("w-5 h-5 flex-shrink-0 mt-0.5", conf.color)} />
          {vuln.title}
        </h3>
      </div>

      <div className="p-5 flex-1 flex flex-col min-h-0">
        <div className="flex p-1 bg-slate-950/50 rounded-xl mb-5 space-x-1 border border-white/5 shrink-0">
          {[
            { id: 't1', label: 'Best Value' },
            { id: 't2', label: 'Premium' },
            { id: 't3', label: 'Quick Fix' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex-1 text-xs font-semibold py-2 rounded-lg transition-all duration-300 relative",
                activeTab === tab.id ? "text-white" : "text-slate-500 hover:text-slate-300"
              )}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId={`active-${vuln.id}`}
                  className="absolute inset-0 bg-white/10 border border-white/10 rounded-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col"
            >
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5 shrink-0">
                <h4 className="font-semibold text-slate-200 text-sm truncate pr-2">{vuln[activeTab].name}</h4>
                <div className="px-2 py-1 rounded bg-slate-950/50 border border-white/5 text-cyan-400 font-mono text-xs shadow-inner shrink-0">
                  {vuln[activeTab].cost}
                </div>
              </div>
              <ul className="space-y-3 overflow-y-auto pr-1 flex-1 no-scrollbar">
                {vuln[activeTab].items.map((item, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start text-sm text-slate-400 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mr-2.5 flex-shrink-0 mt-px opacity-70" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
