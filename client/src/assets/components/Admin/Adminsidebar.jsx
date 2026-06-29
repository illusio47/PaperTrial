import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, Flag, 
  BarChart3, Settings, LogOut, X 
} from 'lucide-react';

import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // Helper logic to verify current active location
  const isActive = (path) => location.pathname === path;

  // Navigation schema targeting Admin API/Page Modules
  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Manage Listings', path: '/admin/listings', icon: BookOpen },
    { name: 'Manage Reports', path: '/admin/reports', icon: Flag },
    { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden transition-opacity duration-300"
        />
      )}

      <aside className={`fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col bg-[#070C0E] text-slate-400 border-r border-slate-900 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } isolation-isolate`}>
        
        {/* Localized Aurora System Properties */}
        <style>{`
          @keyframes aurora-sidebar-shift {
            0%, 100% { opacity: 0.12; transform: scale(1); }
            50% { opacity: 0.22; transform: scale(1.1) translate(-10px, 20px); }
          }
          .animate-aurora-sidebar {
            animation: aurora-sidebar-shift 10s infinite ease-in-out;
          }
          .aurora-active-item {
            position: relative;
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.04) 100%);
          }
          .aurora-active-item::after {
            content: '';
            position: absolute;
            inset: -1px;
            border-radius: 12px;
            padding: 1px;
            background: linear-gradient(90deg, rgba(16, 185, 129, 0.3), rgba(6, 182, 212, 0.3));
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
          }
        `}</style>

        {/* Ambient Aurora Gradient Field */}
        <div className="absolute bottom-[-10%] left-[-20%] w-64 h-64 bg-gradient-to-tr from-emerald-500/10 to-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10 animate-aurora-sidebar" />

        {/* Sidebar Brand Identity Header Area */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-900/50">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5 group">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 text-white w-7 h-7 rounded-lg font-black text-[10px] tracking-widest shadow-md shadow-emerald-950/50 flex items-center justify-center transform transition-transform duration-300 group-hover:rotate-6">
              PT
            </div>
            <span className="text-base font-black text-white tracking-tight antialiased">
              Paper<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Trail</span>
            </span>
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-1.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200 lg:hidden transition-all duration-200 active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Middleware Navigation Stack Loop */}
        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const currentRouteState = isActive(item.path);
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 group ${
                  currentRouteState
                    ? 'aurora-active-item text-emerald-400 shadow-md shadow-black/20'
                    : 'text-slate-500 hover:bg-white/[0.02] hover:text-slate-200 border border-transparent'
                }`}
              >
                <IconComponent className={`w-4 h-4 flex-shrink-0 transition-colors duration-300 ${
                  currentRouteState ? 'text-emerald-400' : 'text-slate-500 group-hover:text-emerald-400'
                }`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Logout Node */}
        <div className="p-4 border-t border-slate-900/50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/5 border border-transparent hover:border-rose-500/10 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-[0.98]"
          >
            <LogOut className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Session Logout</span>
          </button>
        </div>

      </aside>
    </>
  );
}