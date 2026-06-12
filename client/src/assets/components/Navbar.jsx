import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, X, User, ShoppingCart, Heart } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Helper function to handle active page tracking styles
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Books', path: '/books' }, // Connects to Search and Recommendation Module[cite: 1]
    { name: 'Book Reviews', path: '/reviews' }, // Connects to Review and Rating Module[cite: 1]
  ];

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* BRAND LOGO */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-emerald-600 text-white p-2 rounded-xl transition duration-300 group-hover:bg-emerald-500 shadow-sm shadow-emerald-600/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">
                Paper<span className="text-emerald-600">Trail</span>
              </span>
            </Link>
          </div>

          {/* DESKTOP NAVIGATION (Bookflow Style) */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg transition relative">
              <Heart className="w-5 h-5" />
            </button>
            
            <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg transition relative">
              <ShoppingCart className="w-5 h-5" />
            </button>

            <span className="h-4 w-[1px] bg-slate-200"></span>

            {/* User Account Entry Node[cite: 1] */}
            <Link 
              to="/login" 
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-700 text-white font-medium text-sm px-4 py-2 rounded-xl transition shadow-sm"
            >
              <User className="w-4 h-4" />
              <span>Log In</span>
            </Link>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-inner animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-base font-semibold transition ${
                isActive(link.path)
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-slate-900 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition shadow-sm flex items-center justify-center gap-2 text-sm"
            >
              <User className="w-4 h-4" /> Account Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}