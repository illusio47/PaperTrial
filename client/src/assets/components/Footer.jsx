import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Heart, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 font-sans">
      
      {/* 1. TOP NEWSLETTER / VALUE PROPOSITION BANNER */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-xl border border-emerald-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm sm:text-base">100% Verified Marketplace</h4>
              <p className="text-xs text-slate-400">Direct peer-to-peer verification safeguards all textbook exchanges.</p>
            </div>
          </div>
          
          {/* Newsletter Input */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Enter your email for book drop alerts..." 
              className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-full sm:w-64 transition"
            />
            <button className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-sm transition shadow-md shadow-emerald-600/10 flex-shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT LINK GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="bg-emerald-600 text-white p-1.5 rounded-lg transition duration-300 group-hover:bg-emerald-500">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                Paper<span className="text-emerald-400">Trail</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              A MERN stack campus marketplace built to make reading sustainable, affordable, and accessible. Buy, sell, or rent textbooks with automated return tracking[cite: 1].
            </p>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>MERN Tech Campus Hub, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>support@papertrail.com[cite: 1]</span>
              </div>
            </div>
          </div>

          {/* Column 2: Buy / Sell Module Shortcuts */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Marketplace[cite: 1]</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/books" className="hover:text-emerald-400 transition">Browse Academic Books[cite: 1]</Link></li>
              <li><Link to="/books" className="hover:text-emerald-400 transition">Fiction & Novels[cite: 1]</Link></li>
              <li><Link to="/add-book" className="hover:text-emerald-400 transition">Sell Used Books[cite: 1]</Link></li>
              <li><Link to="/my-listings" className="hover:text-emerald-400 transition">Your Listings Directory[cite: 1]</Link></li>
            </ul>
          </div>

          {/* Column 3: Rental Tracker Module Shortcuts */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Book Rentals[cite: 1]</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/books?type=rent" className="hover:text-emerald-400 transition">Rent by Semester[cite: 1]</Link></li>
              <li><Link to="/my-rentals" className="hover:text-emerald-400 transition">Active Rental Logs[cite: 1]</Link></li>
              <li><Link to="/my-orders" className="hover:text-emerald-400 transition">Order History[cite: 1]</Link></li>
              <li><Link to="/reviews" className="hover:text-emerald-400 transition">Seller Ratings & Reviews[cite: 1]</Link></li>
            </ul>
          </div>

          {/* Column 4: Platform Regulations / Admin Access */}
          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Legal & Admin</h5>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/admin" className="hover:text-emerald-400 font-semibold text-emerald-500/90 transition">Admin Dashboard[cite: 1]</Link></li>
              <li><Link to="/terms" className="hover:text-emerald-400 transition">Terms of Reuse</Link></li>
              <li><Link to="/privacy" className="hover:text-emerald-400 transition">Privacy Standards</Link></li>
              <li><span className="inline-flex items-center gap-1 text-[11px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700/60 mt-1"><HelpCircle className="w-3 h-3" /> Ver. 1.0.0</span></li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. LOWER LEGAL COPYRIGHT BLOCK */}
      <div className="bg-slate-950 text-xs text-slate-500 border-t border-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} PaperTrail Project Team. Built with the MERN Stack & MySQL[cite: 1]. All rights reserved.</p>
          <p className="flex items-center gap-1 justify-center sm:justify-start">
            Promoting sustainability in reading with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> in India[cite: 1].
          </p>
        </div>
      </div>

    </footer>
  );
}