function Categoriessection({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <section className="relative mb-20 px-1 isolation-isolate">
      {/* Embedded PaperTrail Aurora System Visual Properties */}
      <style>{`
        @keyframes aurora-gradient-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .aurora-glow-card {
          position: relative;
        }
        .aurora-glow-card::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 24px;
          padding: 1px;
          background: linear-gradient(90deg, #10b981, #06b6d4, #10b981);
          background-size: 200% auto;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          animation: aurora-gradient-rotate 4s linear infinite;
        }
        .aurora-glass-base {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.1) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-glass-active {
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(6, 182, 212, 0.03) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid transparent;
        }
      `}</style>

      {/* Subtle background context grid marker */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none -z-10"></div>

      {/* Section Header */}
      <div className="flex justify-between items-baseline mb-8 pb-3 border-b border-slate-800/40">
        <div className="flex items-center gap-3">
          <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
          <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest antialiased">
            Explore Collections
          </h3>
        </div>
        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-cyan-400 hover:gap-1.5 group/all">
          <span>View All</span>
          <span className="transform transition-transform duration-300 group-hover/all:translate-x-0.5">→</span>
        </span>
      </div>

      {/* Category Cards Layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {categories.map((cat, i) => (
          <div 
            key={i} 
            onClick={() => setSelectedCategory(cat.name)} 
            className={`p-6 rounded-[24px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer text-center group relative overflow-hidden ${
              selectedCategory === cat.name 
                ? 'aurora-glass-active text-white shadow-[0_20px_40px_-15px_rgba(16,185,129,0.2)] aurora-glow-card -translate-y-1' 
                : 'aurora-glass-base hover:border-slate-700/40 text-slate-400 hover:text-slate-200 shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-1.5'
            }`}
          >
            {/* Dynamic Floating Glow Element behind icon */}
            <div className={`absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full blur-md opacity-0 transition-opacity duration-500 pointer-events-none ${
              selectedCategory === cat.name ? 'bg-emerald-500/20 opacity-100' : 'bg-cyan-500/10 group-hover:opacity-100'
            }`} />

            {/* Category Visual Circle Indicator */}
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 relative z-10 font-black text-sm border ${
              selectedCategory === cat.name 
                ? 'bg-gradient-to-tr from-emerald-600 to-cyan-600 text-white border-transparent shadow-md shadow-emerald-950/40 scale-105' 
                : 'bg-slate-900 border-slate-800 text-slate-500 group-hover:text-emerald-400 group-hover:scale-105 group-hover:border-emerald-500/30'
            }`}>
              <span className="transition-transform duration-500 group-hover:rotate-[8deg]">
                {cat.name.charAt(0)}
              </span>
            </div>

            {/* Title Context */}
            <h4 className={`font-bold text-xs sm:text-sm tracking-tight mb-1 transition-colors duration-300 ${
              selectedCategory === cat.name ? 'text-emerald-400' : 'text-slate-300 group-hover:text-white'
            }`}>
              {cat.name}
            </h4>

            {/* Dynamic Count Badge Meta */}
            <p className={`text-[10px] font-semibold tracking-wider transition-colors duration-300 ${
              selectedCategory === cat.name ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-400'
            }`}>
              {cat.count} Books
            </p>
          </div>
        ))}
      </div>
    </section>
  );  
}

export default Categoriessection;