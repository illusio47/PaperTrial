import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, Phone, MapPin, Calendar, ShieldCheck, Edit3, Key, 
  Layers, ShoppingBag, Clock, Heart, BookOpen, Star, IndianRupee, 
  Bell, AlertTriangle, LogOut, Trash2, Award, Check, ChevronRight, 
  Smartphone, Image as ImageIcon, Laptop, Activity
} from 'lucide-react';

export default function UserProfile() {
  // State for toggles in account settings
  const [settings, setSettings] = useState({
    emailNotif: true,
    rentalReminders: true,
    wishlistAlerts: false,
    marketingEmails: false
  });

  // Toggle Handler
  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Realistic Dummy Profile Information
  const [profileData] = useState({
    name: "Alex Mercer",
    email: "alex.mercer@campus.com",
    phone: "+91 98765 43210",
    memberSince: "August 14, 2024",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    address: "Room 402, Boys Hostel 3, Tech Campus Hub, India",
    stats: {
      listed: 12,
      purchased: 8,
      activeRentals: 2,
      wishlistItems: 14
    },
    performance: {
      totalListings: 12,
      booksSold: 6,
      booksRented: 4,
      avgRating: 4.9,
      revenue: "4,250"
    }
  });

  // Activity Log Timeline Dummy Array
  const activities = [
    { id: 1, text: "Listed 'Clean Code' for sale", time: "2 hours ago", type: "list" },
    { id: 2, text: "Purchased 'Atomic Habits' from Seller Hub", time: "Yesterday", type: "buy" },
    { id: 3, text: "Rented 'Introduction to Algorithms' for a 30-day term", time: "3 days ago", type: "rent" },
    { id: 4, text: "Added 'Robbins Basic Pathology' to your Wishlist Catalog", time: "1 week ago", type: "wish" }
  ];

  // Recent Purchases Mock Data
  const recentPurchases = [
    { id: 501, title: "Fundamentals of Physics", author: "Halliday & Resnick", price: 480, image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400" },
    { id: 502, title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", price: 600, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400" }
  ];

  // Favorite Categories
  const favoriteCategories = ["Computer Science", "Engineering", "Business", "Novels", "Medical"];

  // Achievements Badges
  const achievements = [
    { title: "Verified Seller", desc: "Identity & bank authenticated", icon: ShieldCheck, color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
    { title: "Top Reader", desc: "Rented or bought 5+ books", icon: BookOpen, color: "bg-teal-500/10 text-teal-400 border-teal-500/20" },
    { title: "Trusted Member", desc: "Maintained a 4.5+ rating baseline", icon: Award, color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
    { title: "100+ Transactions", desc: "High volume ecosystem contributor", icon: Layers, color: "bg-purple-500/10 text-purple-400 border-purple-500/20" }
  ];

  // Fallback / Empty State Checking
  const user = profileData || {
    name: "Guest User",
    email: "notavailable@domain.com",
    phone: "---",
    memberSince: "---",
    avatar: "",
    address: "No default delivery address configured.",
    stats: { listed: 0, purchased: 0, activeRentals: 0, wishlistItems: 0 },
    performance: { totalListings: 0, booksSold: 0, booksRented: 0, avgRating: 0, revenue: "0" }
  };

  return (
    <div className="min-h-screen bg-[#080E10] font-sans text-slate-300 pb-20 flex flex-col relative overflow-hidden isolation-isolate">
      
      {/* PaperTrail Aurora System Architecture Styles */}
      <style>{`
        @keyframes aurora-run {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(45px, -35px) scale(1.15) rotate(90deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        .animate-aurora-main {
          animation: aurora-run 22s infinite alternate ease-in-out;
        }
        .aurora-panel-panel {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-card-clickable {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-card-clickable:hover {
          transform: translateY(-4px);
          border-color: rgba(16, 185, 129, 0.25);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -5px rgba(16, 185, 129, 0.1);
        }
      `}</style>

      {/* Decorative Technical Canvas Backdrop Layers */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-main pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-main pointer-events-none -z-10" style={{ animationDelay: '-6s' }} />

      {/* ==================== 1. PROFILE MASTER HEADER CARD ==================== */}
      <div className="backdrop-blur-md bg-[#080E10]/40 border-b border-slate-800/40 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="aurora-panel-panel rounded-[32px] p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800/60">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.02] to-cyan-500/[0.02] pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10 text-center sm:text-left">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-700/60 shadow-xl flex-shrink-0 bg-slate-950 flex items-center justify-center group">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <User className="w-12 h-12 text-slate-600" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">{user.name}</h1>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest backdrop-blur-md shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Member
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-400 font-medium tracking-wide">
                  <p className="flex items-center justify-center sm:justify-start gap-2"><Mail className="w-4 h-4 text-emerald-400" /> {user.email}</p>
                  <p className="flex items-center justify-center sm:justify-start gap-2"><Calendar className="w-4 h-4 text-cyan-400" /> Member since {user.memberSince}</p>
                </div>
              </div>
            </div>

            <div className="relative group/btn w-full sm:w-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
              <button className="relative w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 flex-shrink-0 active:scale-[0.98]">
                <Edit3 className="w-4 h-4" /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full relative z-10">

        {/* ==================== 2. ACCOUNT STATISTICS STRIP ==================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Books Listed", value: user.stats.listed, icon: BookOpen, bg: "bg-slate-900 text-slate-400 border-slate-800/60" },
            { label: "Books Purchased", value: user.stats.purchased, icon: ShoppingBag, bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" },
            { label: "Active Rentals", value: user.stats.activeRentals, icon: Clock, bg: "bg-teal-500/10 text-teal-400 border-teal-500/10" },
            { label: "Wishlist Items", value: user.stats.wishlistItems, icon: Heart, bg: "bg-rose-500/10 text-rose-400 border-rose-500/10" },
          ].map((stat, i) => (
            <div key={i} className="aurora-panel-panel p-5 rounded-[22px] flex items-center gap-4 border border-slate-800/40 shadow-xl group transition-all duration-300 hover:border-slate-700/40">
              <div className={`${stat.bg} p-3 rounded-xl border flex items-center justify-center shadow-inner`}>
                <stat.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5">{stat.label}</span>
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">{stat.value}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Dynamic Multi-Column Body Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT SUB-SECTIONS (COL-SPAN 2) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* PERSONAL INFORMATION COMPONENT */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-800/40">
                <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest antialiased">
                  Account Specifications
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-semibold text-slate-400 tracking-wide">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2 tracking-widest">Full Identification Name</span>
                  <div className="bg-[#0B1416] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-slate-300 shadow-inner">
                    <User className="w-4 h-4 text-slate-500" /> <span className="font-semibold">{user.name}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2 tracking-widest">Primary Email Gateway</span>
                  <div className="bg-[#0B1416] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-slate-300 shadow-inner">
                    <Mail className="w-4 h-4 text-slate-500" /> <span className="font-semibold">{user.email}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2 tracking-widest">Mobile Contact Vector</span>
                  <div className="bg-[#0B1416] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-slate-300 shadow-inner">
                    <Smartphone className="w-4 h-4 text-slate-500" /> <span className="font-semibold">{user.phone}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2 tracking-widest">Avatar Vector URL</span>
                  <div className="bg-[#0B1416] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-slate-300 shadow-inner max-w-full">
                    <ImageIcon className="w-4 h-4 text-slate-500 flex-shrink-0" /> <span className="truncate font-semibold">{user.avatar}</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-2 tracking-widest">Ecosystem Delivery/Handover Address</span>
                  <div className="bg-[#0B1416] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3 text-slate-300 shadow-inner">
                    <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0" /> <span className="font-semibold leading-relaxed">{user.address}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-8 pt-4 border-t border-slate-800/60 justify-end">
                <button className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-2 active:scale-[0.98]">
                  <Key className="w-4 h-4 text-cyan-400" /> Change Password
                </button>
                <button className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 shadow-md active:scale-[0.98]">
                  <Edit3 className="w-4 h-4" /> Edit Information
                </button>
              </div>
            </section>

            {/* SELLER PERFORMANCE PANEL */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-6">
              <div className="pb-2 border-b border-slate-800/40 mb-5">
                <h3 className="font-bold text-slate-100 text-sm tracking-wide antialiased">Seller Performance Summary</h3>
                <p className="text-xs text-slate-500 font-semibold mt-1">Ecosystem metric indexes validating peer trading credit scores.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-5 text-center">
                {[
                  { title: "Total Listed", val: user.performance.totalListings, color: "text-slate-200" },
                  { title: "Books Sold", val: user.performance.booksSold, color: "text-emerald-400" },
                  { title: "Books Rented", val: user.performance.booksRented, color: "text-teal-400" },
                  { title: "Avg Rating", val: `${user.performance.avgRating} ★`, color: "text-amber-400" },
                  { title: "Revenue Earned", val: `₹${user.performance.revenue}`, color: "text-cyan-400" }
                ].map((perf, idx) => (
                  <div key={idx} className="bg-[#0A1214] border border-slate-900 rounded-xl p-4 flex flex-col justify-center shadow-inner">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2 leading-none">{perf.title}</span>
                    <span className={`text-base font-black ${perf.color}`}>{perf.val}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* TIMELINE MARKETPLACE RECENT ACTIVITY */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-800/40">
                <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest antialiased">
                  Marketplace Activity
                </h3>
              </div>
              
              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800/60">
                {activities.map((act) => (
                  <div key={act.id} className="relative flex gap-4 pl-8 group/timeline">
                    <div className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[#080E10] border border-slate-800 flex items-center justify-center z-10 shadow-sm transition-colors duration-300 group-hover/timeline:border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    </div>
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-300 leading-snug antialiased transition-colors duration-200 group-hover/timeline:text-slate-100">{act.text}</p>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-900 border border-slate-800/80 px-2.5 py-0.5 rounded-lg self-shrink-0">
                        {act.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT SUB-SECTIONS (COL-SPAN 1) */}
          <div className="space-y-6">
            
            {/* ACHIEVEMENTS BLOCK */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-5">
              <h3 className="font-bold text-slate-200 text-xs uppercase tracking-widest mb-4 flex items-center gap-2 antialiased">
                <Award className="w-4 h-4 text-emerald-400" /> Earned Achievement Tokens
              </h3>
              <div className="space-y-3">
                {achievements.map((ach, i) => (
                  <div key={i} className={`p-3.5 rounded-xl border flex gap-3.5 items-start transition-all duration-300 hover:scale-[1.01] ${ach.color}`}>
                    <ach.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold tracking-wide leading-tight">{ach.title}</h4>
                      <p className="text-[10px] font-semibold opacity-75 mt-1 leading-relaxed">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SETTINGS PANEL WITH TOGGLES */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-5">
              <h3 className="font-bold text-slate-200 text-xs uppercase tracking-widest mb-4 flex items-center gap-2 antialiased">
                <Bell className="w-4 h-4 text-emerald-400" /> Core Account Settings
              </h3>
              
              <div className="space-y-5">
                {[
                  { key: 'emailNotif', label: "Email Notifications", desc: "System dispatch registers" },
                  { key: 'rentalReminders', label: "Rental Reminders", desc: "Automated return reminders" },
                  { key: 'wishlistAlerts', label: "Wishlist Price Drops", desc: "Budget drop indicators" },
                  { key: 'marketingEmails', label: "Marketing Emails", desc: "Promotional campaigns" }
                ].map((togg) => (
                  <div key={togg.key} className="flex items-center justify-between gap-4 py-1.5 first:pt-0 last:pb-0 group/toggle">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300 leading-tight group-hover/toggle:text-white transition-colors duration-200">{togg.label}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1">{togg.desc}</p>
                    </div>
                    {/* Modern Toggle Switch UI */}
                    <button 
                      onClick={() => handleToggle(togg.key)}
                      className={`w-9 h-5 rounded-full flex items-center p-0.5 transition-all duration-300 focus:outline-none shadow-inner border border-transparent ${
                        settings[togg.key] ? 'bg-gradient-to-r from-emerald-600 to-teal-600 justify-end border-emerald-500/20' : 'bg-slate-900 justify-start border-slate-800'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 bg-white rounded-full shadow-md transition-all duration-300" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* FAVORITE CATEGORIES BLOCK */}
            <section className="aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-5">
              <h3 className="font-bold text-slate-300 text-xs uppercase tracking-widest mb-3.5 antialiased">Favorite Categories</h3>
              <div className="flex flex-wrap gap-1.5">
                {favoriteCategories.map((cat, i) => (
                  <span key={i} className="text-[9px] font-black bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 px-3 py-1 rounded-md border border-slate-800/80 hover:border-slate-700/60 uppercase tracking-widest transition-all duration-200">
                    {cat}
                  </span>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* ==================== 3. HORIZONTAL RECENT PURCHASES CARDS ==================== */}
        <section className="mt-10 aurora-panel-panel rounded-[24px] border border-slate-800/40 shadow-xl p-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-5 pb-3 border-b border-slate-800/40">
            <div>
              <h3 className="font-bold text-slate-100 text-base tracking-wide antialiased">Recent Purchases Ledger</h3>
              <p className="text-xs text-slate-500 font-semibold mt-1">Recently completed buying module invoice references.</p>
            </div>
            <Link to="/my-orders" className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1 hover:text-cyan-400 transition-colors duration-200 group/link self-start sm:self-auto">
              <span>View Order History</span> <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentPurchases.map((pub) => (
              <div key={pub.id} className="bg-slate-900/30 border border-slate-800/60 hover:border-slate-700/40 rounded-xl p-3 flex gap-4 transition-all duration-400 hover:bg-slate-900/60 group/purchase">
                <div className="w-12 h-16 bg-slate-950 rounded-lg overflow-hidden border border-slate-800 flex-shrink-0 shadow-md">
                  <img src={pub.image} alt={pub.title} className="w-full h-full object-cover transition-transform duration-500 group-hover/purchase:scale-105" />
                </div>
                <div className="min-w-0 flex flex-col justify-between py-0.5 flex-1">
                  <div>
                    <h4 className="font-bold text-slate-200 text-xs truncate group-hover/purchase:text-emerald-400 transition-colors duration-200">{pub.title}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold mt-0.5">by {pub.author}</p>
                  </div>
                  <span className="text-xs font-black text-slate-300">₹{pub.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 4. DANGER ZONE MODERATION BAR ==================== */}
        <section className="mt-10 bg-rose-500/[0.02] border border-rose-500/20 rounded-[28px] p-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-rose-500/[0.02] rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-3 text-rose-400">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <h3 className="font-black text-base tracking-tight uppercase tracking-wide text-sm">Danger Zone Operations</h3>
          </div>
          <p className="text-xs text-rose-400/70 max-w-2xl leading-relaxed font-medium antialiased">
            Modifying parameters inside this container directly targets data layer instances. Executing account removals deletes listed books, historical transaction tokens, and active rental track files from the system.
          </p>
          
          <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-rose-500/10">
            <button className="bg-transparent hover:bg-rose-500/10 text-rose-400 border border-rose-500/30 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-2 active:scale-[0.98]">
              <LogOut className="w-4 h-4" /> Logout from Session
            </button>
            <button className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 shadow-lg shadow-rose-950/40 active:scale-[0.98]">
              <Trash2 className="w-4 h-4" /> Permanently Delete Account
            </button>
          </div>
        </section>

      </main>

      {/* ==================== 5. FOOTER STRUCTURE ==================== */}
      <footer className="bg-[#050809] text-slate-500 border-t border-slate-900 py-12 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 text-xs font-medium">
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Profile Access</h5>
            <p className="text-slate-500 leading-relaxed max-w-xs font-normal">
              Account telemetry tracks credential logs securely with JSON Web Tokens.
            </p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Ecosystem Channel</h5>
            <p className="text-emerald-400 font-semibold tracking-wide">privacy@papertrail.com</p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Documentation</h5>
            <ul className="space-y-2.5">
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Seller Metrics FAQ</Link></li>
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Dispute Mitigation</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Regulations</h5>
            <ul className="space-y-2.5">
              <li><Link to="/terms" className="hover:text-emerald-400 transition-colors">Ecosystem Compliance</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-950 mt-10 pt-6 text-center text-slate-600 text-[11px] font-normal tracking-wide">
          <p>© {new Date().getFullYear()} PaperTrail. Secure Peer-to-Peer Book Exchange Account Management.</p>
        </div>
      </footer>

    </div>
  );
}