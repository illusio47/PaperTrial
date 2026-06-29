import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Heart, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#090E10] text-slate-400 border-t border-slate-900/50 font-sans antialiased overflow-hidden isolation-isolate">
      {/* Premium Gradient Glow Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Decorative Grid Mesh Overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />

      {/* 1. TOP NEWSLETTER / VALUE PROPOSITION BANNER */}
      <div className="relative border-b border-slate-900/60 bg-slate-950/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-start sm:items-center gap-4 max-w-xl">
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/5 text-emerald-400 p-3 rounded-2xl border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-slate-100 font-bold text-base tracking-tight">100% Verified Marketplace</h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5 leading-relaxed">Direct peer-to-peer verification safeguards all textbook exchanges.</p>
            </div>
          </div>
          
          {/* Newsletter Input */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1 sm:flex-initial group">
              <input 
                type="email" 
                placeholder="Enter your email for book drop alerts..." 
                className="bg-[#0D1517] border border-slate-800 focus:border-emerald-500/50 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none w-full sm:w-72 transition-all duration-300 shadow-inner group-hover:border-slate-700 focus:shadow-[0_0_15px_rgba(16,185,129,0.05)]"
              />
            </div>
            <button className="relative overflow-hidden bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all duration-300 shadow-[0_4px_20px_rgba(16,185,129,0.15)] flex-shrink-0 active:scale-[0.98]">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT LINK GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2.5 group self-start">
              <div className="bg-gradient-to-tr from-emerald-600 to-teal-500 text-white p-2 rounded-xl transition-all duration-300 group-hover:scale-105 shadow-md shadow-emerald-900/20">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-xl font-black text-slate-100 tracking-tight">
                Paper<span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Trail</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm antialiased font-normal">
              A MERN stack campus marketplace built to make reading sustainable, affordable, and accessible. Buy, sell, or rent textbooks with automated return tracking.
            </p>
            <div className="space-y-3.5 text-sm pt-2">
              <div className="flex items-center gap-3 text-slate-400 group/item">
                <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-900">
                  <MapPin className="w-4 h-4 text-emerald-400 transition-transform duration-300 group-hover/item:scale-110" />
                </div>
                <span className="transition-colors group-hover/item:text-slate-200">MERN Tech Campus Hub, India</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400 group/item">
                <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-900">
                  <Mail className="w-4 h-4 text-emerald-400 transition-transform duration-300 group-hover/item:scale-110" />
                </div>
                <span className="transition-colors group-hover/item:text-slate-200">support@papertrail.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Buy / Sell Module Shortcuts */}
          <div>
            <h5 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-emerald-500 pl-3">Marketplace</h5>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/books" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Browse Academic Books
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Fiction & Novels
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/add-book" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Sell Used Books
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/user/listings" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Your Listings Directory
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Rental Tracker Module Shortcuts */}
          <div>
            <h5 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-emerald-500 pl-3">Book Rentals</h5>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/books?type=rent" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Rent by Semester
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/user/rentals" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Active Rental Logs
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/user/orders" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Order History
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/user/reviews" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Seller Ratings & Reviews
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform Regulations / Admin Access */}
          <div>
            <h5 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-emerald-500 pl-3">Legal & Admin</h5>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/admin/dashboard" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Admin Dashboard
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-300 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Terms of Reuse
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center group/link">
                  <span className="relative">
                    Privacy Standards
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-emerald-400 transition-all duration-300 group-hover/link:w-full" />
                  </span>
                </Link>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#0D1517] text-slate-400 px-3 py-1 rounded-lg border border-slate-800/80 shadow-inner">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-400" /> Ver. 1.0.0
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* 3. LOWER LEGAL COPYRIGHT BLOCK */}
      <div className="relative bg-[#050809] border-t border-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs font-medium text-slate-500">
          <p className="tracking-wide font-normal">© {new Date().getFullYear()} PaperTrail Project Team. Built with the MERN Stack & MySQL. All rights reserved.</p>
          <p className="flex items-center gap-1 justify-center sm:justify-start tracking-wide font-normal">
            Promoting sustainability in reading with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5 inline transform hover:scale-110 transition-transform duration-300" /> in India.
          </p>
        </div>
      </div>

    </footer>
  );
}