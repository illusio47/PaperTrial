import { Link } from "react-router-dom";
import { Sparkles, Compass, PlusCircle } from "lucide-react";

function DashboardHero() {
  return (
    <header className="bg-[#080E10] text-slate-100 relative overflow-hidden border-b border-slate-800/40 py-16 md:py-20 isolation-isolate">
      {/* Injecting PaperTrail Aurora Design System Keyframes */}
      <style>{`
        @keyframes aurora-slow-shift {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(40px, -30px) scale(1.15) rotate(60deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        @keyframes aurora-pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.08); }
        }
        .animate-aurora-glow-1 { animation: aurora-slow-shift 15s infinite ease-in-out, aurora-pulse 8s infinite ease-in-out; }
        .animate-aurora-glow-2 { animation: aurora-slow-shift 18s infinite ease-in-out alternate-reverse, aurora-pulse 10s infinite ease-in-out; }
      `}</style>

      {/* Background System Grains & Micro Grids */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#080E10_90%)] pointer-events-none" />

      {/* Floating Fluid Shapes / Light Fields */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-40%] right-[5%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/5 blur-[100px] animate-aurora-glow-1" />
        <div className="absolute bottom-[-30%] left-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-600/15 to-emerald-900/20 blur-[120px] animate-aurora-glow-2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
        
        {/* Typography Segment */}
        <div className="flex-1 text-left">
          <div className="self-start mb-4 transform transition-transform duration-300 hover:scale-[1.02]">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-300 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> 
              <span>Marketplace Dashboard</span>
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white antialiased leading-none">
            Welcome to <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">PaperTrail</span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-400 font-medium mt-3.5 max-w-xl leading-relaxed antialiased">
            Buy, Sell and Rent Books at Affordable Prices. Turn old semesters into revenue and access reading materials sustainably.
          </p>
        </div>

        {/* Action Button Controls Matrix */}
        <div className="flex flex-wrap gap-4 flex-shrink-0">
          
          {/* Primary View Command Accent Layout */}
          <div className="relative group/btn">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-20 group-hover/btn:opacity-40 transition duration-300" />
            <a 
              href="#listings" 
              className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(16,185,129,0.15)] flex items-center gap-2.5 active:scale-[0.98]"
            >
              <Compass className="w-4 h-4 transition-transform duration-300 group-hover/btn:rotate-12" /> 
              <span>Browse Books</span>
            </a>
          </div>

          {/* Secondary Secondary Core Action Control */}
          <Link 
            to="/add-book" 
            className="bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 border border-slate-800/80 hover:border-slate-700/60 font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center gap-2.5 backdrop-blur-md group/sell active:scale-[0.98]"
          >
            <PlusCircle className="w-4 h-4 text-emerald-400 transition-colors duration-300 group-hover/sell:text-cyan-400" /> 
            <span>Sell Book</span>
          </Link>
          
        </div>

      </div>
    </header>
  );
}

export default DashboardHero;