import React from 'react';
import { Menu, Search, Bell, ShieldCheck } from 'lucide-react';
import { useAuth } from "../../../context/AuthContext";

export default function AdminNavbar({ setIsOpen }) {
  // Mock administrative identity parameters
  const { user } = useAuth();

  const adminProfile = {
    name: user?.name || "Administrator",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
  };

  return (
    <nav className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/40 bg-[#080E10]/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 shadow-[0_4px_30px_rgba(0,0,0,0.3)] isolation-isolate">
      {/* PaperTrail Aurora System Graphics and Micro Styles */}
      <style>{`
        @keyframes aurora-subtle-pulse {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        .animate-aurora-nav {
          animation: aurora-subtle-pulse 6s infinite ease-in-out;
        }
        .aurora-input-glow {
          position: relative;
          border-radius: 12px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
        }
        .aurora-input-glow:focus-within {
          background: linear-gradient(90deg, #10b981, #06b6d4);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>

      {/* Background Aurora Ambient Glow Effects */}
      <div className="absolute top-0 right-1/4 w-48 h-12 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-xl pointer-events-none -z-10 animate-aurora-nav" />

      {/* Mobile Menu Action Toggle Trigger & Global Search Interface */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden transition duration-200 active:scale-95"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Interface Input Area */}
        <div className="relative hidden sm:block w-64 md:w-80 group/search">
          <div className="aurora-input-glow">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within/search:text-emerald-400 transition-colors">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search listings, transaction IDs, users..."
              className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2 text-xs font-medium focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Global Notifications Utility & Account Badge */}
      <div className="flex items-center gap-4">
        <button className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-2.5 text-slate-400 hover:bg-slate-800 hover:text-emerald-400 transition duration-200 shadow-sm active:scale-95 group/bell">
          <Bell className="w-4 h-4 transition-transform group-hover/bell:rotate-[15deg]" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full ring-2 ring-[#080E10] animate-pulse"></span>
        </button>

        <span className="h-6 w-[1px] bg-slate-800"></span>

        {/* Authenticated Identity Node */}
        <div className="flex items-center gap-3 group/profile cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-200 group-hover/profile:text-emerald-400 transition-colors duration-200 leading-tight">
              {adminProfile.name}
            </p>
            <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-2 py-0.5 rounded-md mt-1 shadow-sm">
              <ShieldCheck className="w-3 h-3" /> Administrator
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-cyan-600 text-white font-black text-sm flex items-center justify-center shadow-md transition-transform duration-300 group-hover/profile:scale-105">
            {adminProfile.name.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

    </nav>
  );
}