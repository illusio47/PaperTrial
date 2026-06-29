import { Clock } from 'lucide-react';

function Activitysection({ activities }) {
  return (
    <section className="relative bg-[#0F171A]/70 backdrop-blur-xl rounded-[24px] border border-slate-800/40 p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] group transition-all duration-300 hover:border-slate-700/40 isolation-isolate">
      {/* Embedded PaperTrail Aurora System Visual Properties */}
      <style>{`
        @keyframes aurora-pulse-subtle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        .animate-aurora-glow-subtle {
          animation: aurora-pulse-subtle 6s infinite ease-in-out;
        }
      `}</style>

      {/* Background Aurora Accent Element */}
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-tr from-emerald-500/10 to-cyan-500/5 rounded-full blur-2xl pointer-events-none -z-10 animate-aurora-glow-subtle" />

      {/* Header Matrix Configuration Layout */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-800/60 mb-6">
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-xl text-emerald-400 group-hover:scale-105 transition-transform duration-300">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-100 text-sm uppercase tracking-widest antialiased">Recent Platform Activity</h3>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Your historical actions mapped inside PaperTrail modules.</p>
        </div>
      </div>

      {/* Activity Timeline Processing List */}
      <div className="divide-y divide-slate-800/60">
        {activities.map((item) => (
          <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group/item transition-all duration-200">
            <div className="flex items-center gap-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex-shrink-0 ring-4 ring-emerald-500/10 group-hover/item:scale-125 transition-transform duration-300" />
              <p className="text-sm text-slate-300 font-medium tracking-wide antialiased group-hover/item:text-slate-100 transition-colors duration-200">{item.text}</p>
            </div>
            
            <div className="flex items-center gap-2.5 pl-5 sm:pl-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-900 border border-slate-800/80 px-2.5 py-1 rounded-lg">
                {item.time}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-2.5 py-1 rounded-lg shadow-sm shadow-emerald-950/20">
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Activitysection;