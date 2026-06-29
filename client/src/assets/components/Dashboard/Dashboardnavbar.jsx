import { Link } from 'react-router-dom';
import { BookOpen, Search, User, ShoppingBag, Calendar, Heart } from 'lucide-react';

import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboardnavbar({searchTitle, setSearchTitle}) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const { user } = useAuth();
  
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#080E10]/80 border-b border-slate-800/40 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 isolation-isolate">
      {/* Local Aurora Theme Animation Adjustments */}
      <style>{`
        @keyframes aurora-pulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.1); }
        }
        .animate-aurora-glow {
          animation: aurora-pulse 8s infinite ease-in-out;
        }
      `}</style>

      {/* Background Aurora Ambient Effects */}
      <div className="absolute top-0 right-1/4 w-72 h-32 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-2xl pointer-events-none -z-10 animate-aurora-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 text-white p-2 rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] shadow-sm flex items-center justify-center">
              <BookOpen className="w-5 h-5 transition-transform duration-500 group-hover:rotate-[6deg]" />
            </div>
            <span className="text-xl font-black text-white tracking-tight antialiased hidden sm:inline">
              Paper<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Trail</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative group/search">
            <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300 shadow-inner">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 focus-within:text-emerald-400">
                <Search className="w-4 h-4 transition-colors duration-300" />
              </div>
              <input
                type="text"
                placeholder="Search marketplace for titles, authors, or subjects..."
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all duration-300"
              />
            </div>
          </div>

          {/* Nav & Profile Icons */}
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <Link to="/my-orders" className="p-2.5 text-slate-400 hover:text-emerald-400 rounded-xl hover:bg-slate-900/50 border border-transparent hover:border-slate-800/60 transition-all duration-200 hidden md:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4" /> <span>Orders</span>
            </Link>
            <Link to="/my-rentals" className="p-2.5 text-slate-400 hover:text-emerald-400 rounded-xl hover:bg-slate-900/50 border border-transparent hover:border-slate-800/60 transition-all duration-200 hidden md:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
              <Calendar className="w-4 h-4" /> <span>Rentals</span>
            </Link>
            <Link to="/wishlist" className="p-2.5 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-slate-900/50 border border-transparent hover:border-slate-800/60 transition-all duration-200 relative group/heart">
              <Heart className="w-5 h-5 transition-transform duration-300 group-hover/heart:scale-105" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full animate-ping"></span>
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></span>
            </Link>

            <span className="h-5 w-[1px] bg-slate-800 hidden sm:inline"></span>

            {/* User Dropdown Profile Placeholder */}
            <Link to="/profile" className="flex items-center gap-3 p-1.5 hover:bg-slate-900/60 rounded-xl border border-transparent hover:border-slate-800/50 transition-all duration-300 group/profile">
              <div className="w-8 h-8 bg-gradient-to-tr from-emerald-600 to-cyan-600 rounded-lg text-white font-bold text-sm flex items-center justify-center shadow-md transition-transform duration-300 group-hover/profile:scale-105">
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-slate-200 group-hover/profile:text-emerald-400 transition-colors duration-200 leading-tight">{user?.name || "User Account"}</p>
                <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">Verified Member</p>
              </div>
            </Link>

            <button
              onClick={handleLogout}
              className="bg-transparent hover:bg-red-500/10 text-red-400 border border-red-500/20 hover:border-red-500/40 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 active:scale-95"
            >
              Logout
            </button>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Dashboardnavbar;