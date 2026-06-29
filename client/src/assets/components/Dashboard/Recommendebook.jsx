import { ArrowRight, ArrowUpRight } from 'lucide-react';

function Recommendebook({ recommendedBooks }) {
  return (
    <section className="my-16 bg-[#090F11] border border-slate-800/40 rounded-[32px] p-6 sm:p-10 text-white relative overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] isolation-isolate">
      {/* PaperTrail Aurora Local Animation Core Styles */}
      <style>{`
        @keyframes aurora-flow-infinite {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(30px, -40px) scale(1.1) rotate(90deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        .animate-aurora-rec {
          animation: aurora-flow-infinite 12s infinite alternate ease-in-out;
        }
        .aurora-glass-card-rec {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.005) 100%);
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-glass-card-rec:hover {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.01) 100%);
          border-color: rgba(16, 185, 129, 0.3);
          transform: scale(1.015) translateY(-2px);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5), 0 0 30px -5px rgba(16, 185, 129, 0.1);
        }
      `}</style>

      {/* Decorative Structural System Elements */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 rounded-full blur-[100px] animate-aurora-rec pointer-events-none -z-10"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-80 h-80 bg-gradient-to-tr from-cyan-500/10 to-teal-500/5 rounded-full blur-[80px] pointer-events-none -z-10" style={{ animationDelay: '-4s' }}></div>

      {/* Header Matrix Configuration Layout */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8 pb-4 border-b border-slate-800/60 relative z-10">
        <div>
          <div className="transform transition-transform duration-300 hover:scale-[1.02] self-start inline-block">
            <span className="text-[9px] bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-300 font-black tracking-widest uppercase px-3 py-1 rounded-full border border-emerald-500/20 shadow-sm backdrop-blur-md">
              Tailored Selections
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black mt-3 tracking-tight text-slate-100 antialiased">
            Recommended For Your Semesters
          </h3>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-emerald-400 hover:text-cyan-400 flex items-center gap-1.5 transition-colors duration-300 group/all self-start sm:self-auto">
          <span>See All</span> 
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/all:translate-x-1" />
        </button>
      </div>

      {/* Grid Elements Collection Processing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
        {recommendedBooks.map((rec) => (
          <div key={rec.id} className="aurora-glass-card-rec rounded-2xl p-4 flex gap-4 group">
            
            {/* Visual Image Media Framing */}
            <div className="w-20 aspect-[3/4] bg-slate-950 rounded-xl overflow-hidden flex-shrink-0 border border-slate-800/60 relative shadow-md">
              <img src={rec.image} alt={rec.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-[0.95]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Typography Content Structural Metadata Panel */}
            <div className="flex flex-col justify-between flex-1 min-w-0">
              <div>
                <h4 className="font-bold text-slate-200 text-sm tracking-tight line-clamp-1 transition-colors duration-300 group-hover:text-emerald-400" title={rec.title}>
                  {rec.title}
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-1 truncate">by {rec.author}</p>
              </div>
              
              {/* Lower Details Pricing Matrix Actions */}
              <div className="flex items-end justify-between mt-3">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-slate-600 block mb-0.5">Buy Edition</span>
                  <span className="text-sm font-black text-slate-100 tracking-tight">₹{rec.price}</span>
                </div>
                
                <button className="p-2 bg-gradient-to-tr from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white rounded-xl transition-all duration-300 shadow-md shadow-emerald-950/40 active:scale-90 group/btn">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Recommendebook;