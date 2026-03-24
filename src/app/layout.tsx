import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VIT Tech Audit | Disaster Recovery",
  description: "A Complete Technical Audit - Vulnerabilities, Solutions & Upgrade Recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark bg-mesh">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-slate-200 flex h-screen overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        {/* Animated ambient background elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px]"></div>
          <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-cyan-600/10 blur-[120px]"></div>
        </div>

        <Sidebar />
        
        <main className="flex-1 w-full h-full overflow-y-auto no-scrollbar relative z-10 pt-20 p-4 md:pt-8 md:p-8">
          <div className="mx-auto max-w-[1600px] w-full min-h-full pb-16">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
