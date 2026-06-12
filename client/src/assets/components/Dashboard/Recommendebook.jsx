import { ArrowRight, ArrowUpRight } from 'lucide-react';

function Recommendebook({ recommendedBooks }) {
    return (
               <section className="my-16 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-end mb-6 relative z-10">
            <div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold tracking-widest uppercase px-2.5 py-1 rounded-md border border-emerald-500/20">Tailored Selections</span>
              <h3 className="text-2xl font-black mt-2 tracking-tight">Recommended For Your Semesters</h3>
            </div>
            <button className="text-sm font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition">
              See All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
            {recommendedBooks.map((rec) => (
              <div key={rec.id} className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 flex gap-4 hover:bg-white/10 transition duration-300 group">
                <div className="w-20 aspect-[3/4] bg-white/10 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <h4 className="font-bold text-white text-sm tracking-tight line-clamp-1 group-hover:text-emerald-400 transition">{rec.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">by {rec.author}</p>
                  </div>
                  <div className="flex items-end justify-between mt-2">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Buy Edition</span>
                      <span className="text-sm font-extrabold text-white">₹{rec.price}</span>
                    </div>
                    <button className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg font-bold text-xs transition">
                      <ArrowUpRight className="w-4 h-4 text-white" />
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