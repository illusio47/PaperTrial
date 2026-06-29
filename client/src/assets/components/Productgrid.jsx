import { useState, useEffect } from "react";
import api from "../../api/axios";

import { ArrowRight } from 'lucide-react';
import BookCard from '../components/BookCard';

function Productgrid() {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  const fetchBooks = async () => {
    try {
      const res = await api.get("http://localhost:5000/api/books");

      setFeaturedBooks(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchBooks();
}, []);

if (loading) {
  return (
    <section className="max-w-7xl mx-auto py-20 text-center">
      Loading books...
    </section>
  );
}

  return (
    <section className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 isolation-isolate overflow-hidden">
      {/* PaperTrail Aurora Localization Styles */}
      <style>{`
        @keyframes aurora-pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.08); }
        }
        .animate-aurora-glow-grid {
          animation: aurora-pulse-slow 8s infinite ease-in-out;
        }
      `}</style>

      {/* Decorative Technical Canvas Backdrop Layer */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[100px] pointer-events-none -z-10 animate-aurora-glow-grid" />

      {/* Section Header Grid Module */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-10 pb-4 border-b border-slate-800/40 gap-4 relative z-10">
        <div>
          <div className="transform transition-transform duration-300 hover:scale-[1.01] self-start inline-block mb-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm backdrop-blur-md">
              Ecosystem Showcase
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
            Trending Handpicked Listings
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
            Verified book quality from local sellers near you.
          </p>
        </div>
        
        <button className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-400 hover:text-cyan-400 transition-colors duration-300 group">
          <span>Explore All Listings</span> 
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Book Card Component Layout Loop */}
      <div className="relative z-10">
        <BookCard book={featuredBooks} />
      </div>

      {/* Mobile Call-To-Action Element */}
      <div className="mt-10 text-center sm:hidden relative z-10">
        <button className="w-full bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white border border-slate-800 font-bold py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 backdrop-blur-md active:scale-[0.98]">
          Explore All Listings
        </button>
      </div>
    </section>
  );
}

export default Productgrid;