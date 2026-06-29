import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function BookDetail() {
  const { id } = useParams();
  console.log("Book ID:", id);

  const [book, setBook] = useState(null);

  useEffect(() => {
    api
      .get(`http://localhost:5000/api/books/${id}`)
      .then((res) => {
        console.log("BOOK DATA:", res.data);
        setBook(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  if (!book) {
    return (
      <div className="min-h-screen bg-[#080E10] flex items-center justify-center text-slate-400 font-semibold text-sm tracking-widest uppercase">
        <style>{`
          @keyframes pulse-light {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }
          .animate-loading { animation: pulse-light 1.5s infinite ease-in-out; }
        `}</style>
        <span className="animate-loading">Loading System Parameters...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080E10] text-slate-100 flex flex-col relative overflow-hidden font-sans isolation-isolate">
      {/* PaperTrail Aurora System CSS Keyframe Injections */}
      <style>{`
        @keyframes aurora-slow-shift {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(50px, -40px) scale(1.2) rotate(45deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        @keyframes aurora-pulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        .animate-aurora-glow-1 { animation: aurora-slow-shift 20s infinite ease-in-out, aurora-pulse 8s infinite ease-in-out; }
        .animate-aurora-glow-2 { animation: aurora-slow-shift 25s infinite ease-in-out alternate-reverse, aurora-pulse 10s infinite ease-in-out; }
        .aurora-glass-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.005) 100%);
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .aurora-glow-border-btn {
          position: relative;
        }
        .aurora-glow-border-btn::after {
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
        }
      `}</style>

      {/* Background Matrix Mesh & Fluid Shapes */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-glow-1 pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-glow-2 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10 w-full flex-1 flex flex-col justify-center gap-8">
        
        {/* Core Showcase Frame Panel */}
        <div className="aurora-glass-card rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.5)] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Book Image Frame Segment */}
          <div className="relative group/media aspect-[4/5] w-full max-w-sm mx-auto bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/60 shadow-2xl">
            <img
              src="https://placehold.co/500x700?text=PaperTrail"
              alt={book.title}
              className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/media:scale-105 group-hover/media:brightness-[0.95]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/media:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>

          {/* Book Informational Structural Node */}
          <div className="flex flex-col h-full justify-center">

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight antialiased">
                {book.title}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-slate-400 mt-2">
                by <span className="text-slate-200">{book.author_name}</span>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border border-emerald-500/20 shadow-sm backdrop-blur-md">
                {book.condition_type}
              </span>
            </div>

            {/* Pricing Controls Segment */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-slate-800/60 py-6 max-w-md">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Buy Price</span>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  ₹{book.selling_price}
                </h2>
              </div>
              <div className="border-l border-slate-800/60 pl-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Rent Intent</span>
                <p className="text-sm font-semibold text-slate-300 mt-2">
                  From <span className="text-cyan-400 font-extrabold">₹{book.rental_price_per_day}</span> / day
                </p>
              </div>
            </div>

            {/* Star Rating Layout Node */}
            <div className="mt-6 flex items-center gap-2">
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-lg border border-amber-500/20 text-xs font-bold">
                <span>⭐</span>
                <span>{book.rating}</span>
                <span className="text-slate-500 font-normal">/ 5</span>
              </div>
            </div>

            {/* CTA Core Execution Matrix */}
            <div className="mt-8 flex flex-wrap gap-4 max-w-md">
              <div className="flex-1 relative group/btn min-w-[140px]">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
                <button className="w-full relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-lg active:scale-[0.99]">
                  Buy Now
                </button>
              </div>

              <button className="flex-1 min-w-[140px] bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 border border-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 backdrop-blur-md active:scale-[0.99]">
                Rent Book
              </button>
            </div>

            {/* Seller Info Context Box */}
            <div className="mt-10 border-t border-slate-800/60 pt-6 max-w-md">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5">
                Seller Information
              </h3>
              <div className="bg-[#0B1416] border border-slate-800/80 p-3.5 rounded-xl flex items-center gap-3 shadow-inner">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-cyan-600 text-white font-black text-xs flex items-center justify-center uppercase shadow-md">
                  {book.seller_name?.charAt(0) || "S"}
                </div>
                <p className="text-xs font-bold text-slate-400">
                  Book owner: <span className="text-slate-200 font-extrabold">{book.seller_name}</span>
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Description Dynamic Structural Section */}
        <div className="aurora-glass-card rounded-[28px] shadow-[0_12px_40px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-3">
            Description
          </h2>
          <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-4xl antialiased">
            {book.description}
          </p>
        </div>

        {/* Reviews Metric Module Section */}
        <div className="aurora-glass-card rounded-[28px] shadow-[0_12px_40px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 border-l-2 border-cyan-500 pl-3">
            Reviews
          </h2>

          <div className="space-y-4 max-w-3xl">
            {/* Review Block 1 */}
            <div className="bg-[#0B1416]/40 border border-slate-800/40 p-4 rounded-xl shadow-inner transition-colors duration-300 hover:border-slate-700/30">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="font-bold text-sm text-slate-200">
                  Anjali Nair
                </p>
                <p className="text-xs tracking-wider text-amber-400 font-bold">
                  ★★★★★
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium antialiased">
                Book was exactly as described.
              </p>
            </div>

            {/* Review Block 2 */}
            <div className="bg-[#0B1416]/40 border border-slate-800/40 p-4 rounded-xl shadow-inner transition-colors duration-300 hover:border-slate-700/30">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="font-bold text-sm text-slate-200">
                  Arjun Menon
                </p>
                <p className="text-xs tracking-wider text-amber-400 font-bold">
                  ★★★★☆
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium antialiased">
                Good condition and fast delivery.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}