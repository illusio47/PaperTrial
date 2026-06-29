function Categories({ categories }) {
  return (
    <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 isolation-isolate">
      {/* Embedded PaperTrail Aurora Design System styles */}
      <style>{`
        @keyframes aurora-border-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .aurora-glass-card {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.5) 0%, rgba(15, 23, 42, 0.2) 100%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-btn-interactive {
          position: relative;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-btn-interactive:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(6, 182, 212, 0.03) 100%);
          color: #10b981;
          box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.5), 0 0 20px -5px rgba(16, 185, 129, 0.2);
        }
        .aurora-btn-interactive:hover::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 12px;
          padding: 1px;
          background: linear-gradient(90deg, #10b981, #06b6d4, #10b981);
          background-size: 200% auto;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          animation: aurora-border-rotate 4s linear infinite;
        }
      `}</style>

      {/* Main Glassmorphism Presentation Panel */}
      <div className="aurora-glass-card rounded-[24px] p-6 sm:p-8 shadow-[0_24px_50px_rgba(0,0,0,0.4)] relative overflow-hidden">
        {/* Subtle top edge glare line */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

        {/* Section Heading with Aurora System Design Accent */}
        <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-6 pb-2 border-b border-slate-800/40">
          <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full hidden sm:inline-block"></span>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest antialiased text-center sm:text-left">
            Popular Categories
          </h3>
        </div>

        {/* Category Badge Elements Container Matrix */}
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start relative z-10">
          {categories.map((category, index) => (
            <button 
              key={index} 
              className="aurora-btn-interactive text-slate-300 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider antialiased"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;