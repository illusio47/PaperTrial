import { RefreshCw, Search } from 'lucide-react';

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0B1313] text-slate-100 py-24 px-4 sm:px-6 lg:px-8 isolation-isolate">
      {/* Injecting premium dynamic keyframe animations locally */}
      <style>{`
        @keyframes mesh-move {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          33% { transform: translate(40px, -60px) scale(1.15) rotate(120deg); }
          66% { transform: translate(-30px, 40px) scale(0.9) rotate(240deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(360deg); }
        }
        @keyframes float-slow {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes float-delayed {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(12px) rotate(-2deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.08); }
        }
        .animate-mesh-1 { animation: mesh-move 25s infinite alternate ease-in-out; }
        .animate-mesh-2 { animation: mesh-move 30s infinite alternate-reverse ease-in-out; }
        .animate-float-1 { animation: float-slow 7s infinite ease-in-out; }
        .animate-float-2 { animation: float-delayed 8s infinite ease-in-out; }
        .animate-glow { animation: pulse-glow 10s infinite ease-in-out; }
        .glass-panel-interactive {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .glass-panel-interactive:hover {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
          border-color: rgba(16, 185, 129, 0.3);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5), 0 0 30px -5px rgba(16, 185, 129, 0.15);
          transform: translateY(-6px);
        }
        .spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Premium Background Grid System */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      {/* Radial Vignette Overlay for Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#0B1313_90%)] pointer-events-none"></div>

      {/* High-Fidelity Animated Ambient Mesh Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-600/20 to-teal-800/10 blur-[120px] animate-mesh-1 animate-glow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-teal-600/15 to-emerald-900/20 blur-[140px] animate-mesh-2 animate-glow"></div>
        <div className="absolute top-[30%] right-[20%] w-[350px] h-[350px] rounded-full bg-emerald-500/10 blur-[100px] animate-glow"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column Layout: Tagline, Typography, Brand Narrative, and Search CTA Block */}
        <div className="lg:col-span-7 text-left flex flex-col justify-center">
          
          {/* Tagline Announcement Badge Component */}
          <div className="self-start mb-6 transform transition-all duration-300 hover:scale-[1.02]">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-300 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-md">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400 spin-slow" /> 
              <span className="tracking-wide uppercase tracking-widest text-[10px]">Promoting Sustainable Reading</span>
            </span>
          </div>

          {/* Premium Main Hero Typography Hierarchy */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6 text-white selection:bg-emerald-500/30">
            Your Track to <br />
            <span className="relative inline-block mt-1">
              <span className="absolute -inset-1 rounded-lg bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-md opacity-70"></span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                Affordable Reading: 
              </span>
            </span>
            <br />
            <span className="text-slate-200 text-3xl sm:text-4xl md:text-5xl font-extrabold block mt-2 opacity-95">
              Buy, Sell & Rent Used Books 
            </span>
          </h1>

          {/* Balanced Subtext Contextual Explainer Block */}
          <p className="max-w-xl text-base sm:text-lg text-slate-400 font-normal leading-relaxed mb-10 opacity-90">
            Join the PaperTrail community. Turn your bookshelves into cash, rent textbooks for a fraction of the cost, and reduce waste.
          </p>

          {/* SearchBar Component Placeholder Area */}
          <div className="max-w-xl w-full group relative rounded-2xl p-[1px] bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 focus-within:from-emerald-500/50 focus-within:via-teal-500/50 focus-within:to-emerald-500/50 transition-all duration-500 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] hover:shadow-[0_15px_40px_-10px_rgba(16,185,129,0.1)]">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-2xl opacity-0 group-focus-within:opacity-100 blur-xl transition-opacity duration-500"></div>
            
            <div className="relative bg-[#0F1919]/90 backdrop-blur-xl p-2 rounded-[15px] flex flex-col sm:flex-row gap-2 items-center">
              <div className="flex items-center flex-1 w-full px-3 gap-3">
                <Search className="text-emerald-400/70 group-focus-within:text-emerald-400 w-5 h-5 flex-shrink-0 transition-colors duration-300" />
                <input 
                  type="text" 
                  placeholder="Search by title, author, category or ISBN... " 
                  className="w-full py-3 text-slate-200 placeholder-slate-500 focus:outline-none bg-transparent text-sm antialiased font-medium tracking-wide"
                  //value={searchQuery}
                  // onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="w-full sm:w-auto relative group/btn overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(16,185,129,0.25)] active:scale-[0.98]">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <span>Find Books</span>
                  <span className="inline-block transform transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                </span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Column Layout: High-fidelity Premium Floating Visual Dashboards */}
        <div className="lg:col-span-5 relative h-[500px] w-full hidden sm:flex items-center justify-center pointer-events-none lg:pointer-events-auto">
          
          {/* Background Structural Decorative Abstract Geometry */}
          <div className="absolute w-72 h-72 rounded-3xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/10 rotate-12 scale-95 blur-[2px] pointer-events-none"></div>

          {/* Floating Card 1: Live Marketplace Circulation Analytics Widget */}
          <div className="absolute top-[8%] left-[5%] w-72 glass-panel-interactive p-5 rounded-2xl animate-float-1 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              </div>
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-400/10 px-2 py-0.5 rounded-md">Live Rental</span>
            </div>
            <p className="text-sm font-semibold text-white mb-1">Advanced Organic Chemistry</p>
            <p className="text-xs text-slate-400 mb-3">Rented by Alex M. • 2 mins ago</p>
            <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full w-[78%] rounded-full"></div>
            </div>
            <div className="flex justify-between items-center mt-3 text-[11px] font-medium text-slate-400">
              <span>Saved 82% vs Retail</span>
              <span className="text-emerald-400 font-semibold">$12.50/mo</span>
            </div>
          </div>

          {/* Floating Card 2: Micro Platform Sustainability Metric Counter */}
          <div className="absolute bottom-[12%] right-[2%] w-64 glass-panel-interactive p-5 rounded-2xl animate-float-2 shadow-2xl">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Eco Contribution</p>
            <p className="text-3xl font-black tracking-tight text-white mb-2 bg-gradient-to-r from-white to-slate-300 bg-clip-text">14,820</p>
            <p className="text-xs text-emerald-300/90 font-medium flex items-center gap-1.5 mb-3">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span> 
              Books Saved From Waste
            </p>
            <div className="grid grid-cols-2 gap-2 border-t border-slate-800/60 pt-3">
              <div>
                <span className="block text-[10px] text-slate-500 font-medium uppercase">Active Users</span>
                <span className="text-sm font-bold text-slate-200">5.2k+</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-medium uppercase">Circulation</span>
                <span className="text-sm font-bold text-teal-400">94.2%</span>
              </div>
            </div>
          </div>

          {/* Deep Spatial Structural Layer Ring Element */}
          <div className="absolute w-80 h-80 rounded-full border border-slate-700/20 bg-gradient-to-b from-transparent to-white/[0.01] -z-10 pointer-events-none backdrop-blur-[1px]"></div>
          
        </div>

      </div>
    </section>
  );
}

export default Hero;