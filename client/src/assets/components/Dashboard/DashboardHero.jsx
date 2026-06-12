import { Link } from "react-router-dom";
import { Sparkles, Compass, PlusCircle } from "lucide-react";
function DashboardHero() {
    return (
    <header className="bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 mb-3 backdrop-blur-sm">
              <Sparkles className="w-3 h-3 text-emerald-400" /> Marketplace Dashboard
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Welcome to PaperTrail
            </h2>
            <p className="text-sm sm:text-base text-teal-100/80 mt-2 max-w-xl">
              Buy, Sell and Rent Books at Affordable Prices. Turn old semesters into revenue and access reading materials sustainably.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#listings" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-3 rounded-xl transition shadow-md shadow-emerald-950/40 flex items-center gap-2">
              <Compass className="w-4 h-4" /> Browse Books
            </a>
            <Link to="/add-book" className="bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold text-sm px-5 py-3 rounded-xl transition flex items-center gap-2 backdrop-blur-sm">
              <PlusCircle className="w-4 h-4 text-emerald-400" /> Sell Book
            </Link>
          </div>
        </div>
      </header>
    );
}
export default DashboardHero;