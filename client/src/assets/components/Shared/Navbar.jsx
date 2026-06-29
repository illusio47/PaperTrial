import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, X, User, ShoppingCart, Heart } from 'lucide-react';

import { useAuth } from "../../../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Helper function to handle active page tracking styles
  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Books', path: '/books' }, // Connects to Search and Recommendation Module
    { name: 'Book Reviews', path: '/reviews' }, // Connects to Review and Rating Module
  ];

  const { user } = useAuth();

  console.log("Navbar User:", user);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-950/70 border-b border-slate-200/50 dark:border-slate-800/50 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.03)] transition-all duration-300">
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-drawer {
          animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* BRAND LOGO */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-gradient-to-tr from-emerald-600 to-teal-500 text-white p-2 rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] shadow-sm shadow-emerald-600/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 transition-transform duration-500 group-hover:rotate-[6deg]" />
              </div>
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight antialiased">
                Paper<span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Trail</span>
              </span>
            </Link>
          </div>

          {/* DESKTOP NAVIGATION (Bookflow Style) */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900/[0.03] dark:bg-white/[0.03] p-1 rounded-xl border border-slate-200/30 dark:border-white/5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group/link ${
                  isActive(link.path)
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {!isActive(link.path) && (
                  <span className="absolute bottom-1 left-4 right-4 h-[1.5px] bg-emerald-500 origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100" />
                )}
              </Link>
            ))}
          </div>

          {/* ACTION BUTTONS */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-2 rounded-xl transition duration-200 hover:bg-slate-50 dark:hover:bg-slate-900 relative group/icon">
              <Heart className="w-4 h-4 transition-transform duration-300 group-hover/icon:scale-110" />
            </button>

            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-2 rounded-xl transition duration-200 hover:bg-slate-50 dark:hover:bg-slate-900 relative group/icon">
              <ShoppingCart className="w-4 h-4 transition-transform duration-300 group-hover/icon:scale-110" />
            </button>

            <span className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800"></span>

            {/* Register Button */}
            {user ? (
              <Link
                to={
                  user.role?.toUpperCase() === "ADMIN"
                    ? "/admin/dashboard"
                    : "/user/dashboard"
                }
                className="flex items-center gap-3 group/profile p-1 pr-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition duration-300"
              >
                <div className="w-9 h-9 bg-gradient-to-tr from-emerald-600 to-teal-500 text-white rounded-xl flex items-center justify-center font-bold shadow-md shadow-emerald-600/10 transition-transform duration-300 group-hover/profile:scale-105">
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                <div className="hidden lg:block">
                  <p className="text-xs font-bold text-slate-900 dark:text-white group-hover/profile:text-emerald-600 dark:group-hover/profile:text-emerald-400 transition-colors">
                    {user.name}
                  </p>
                  <p className="text-[10px] uppercase font-semibold text-slate-400 dark:text-slate-500 tracking-wider">
                    {user.role?.toUpperCase() === "ADMIN"
                      ? "Administrator"
                      : "Member"}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/register"
                  className="border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition duration-200 active:scale-95"
                >
                  Register
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition duration-200 shadow-sm hover:shadow-emerald-600/20 active:scale-95 group/login"
                >
                  <User className="w-3.5 h-3.5 transition-transform duration-300 group-hover/login:translate-x-0.5" />
                  <span>Log In</span>
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE TOGGLE BUTTON */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-50 transition duration-200"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 pt-3 pb-6 space-y-1 shadow-xl animate-drawer absolute left-0 right-0 top-16">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                isActive(link.path)
                  ? 'bg-emerald-50 text-emerald-700 font-bold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-slate-900 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition shadow-sm flex items-center justify-center gap-2 text-sm"
            >
              <User className="w-4 h-4" /> Account Login
            </Link>

            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="w-full text-center border border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition text-sm"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}