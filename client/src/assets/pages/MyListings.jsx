import React, { useState, useEffect } from 'react';
import api from "../../api/axios";
import { Link } from 'react-router-dom';
import { 
  PlusCircle, Search, Filter, MoreVertical, Edit3, Trash2, 
  ExternalLink, BookOpen, CheckCircle, Clock, ShoppingBag, 
  Calendar, ArrowUpRight, Inbox, Tag, Layers
} from 'lucide-react';

export default function MyListings() {
  // Dummy Data for Listings
  const [listings, setListings] = useState([]);

  const stats = [
    { label: "Total Listings", value: "24", icon: Layers, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/10" },
    { label: "Active Listings", value: "18", icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/10" },
    { label: "Books Sold", value: "04", icon: Tag, color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/10" },
    { label: "Books Rented", value: "02", icon: Calendar, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/10" },
  ];

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await api.get(
          "http://localhost:5000/api/books/my/1"
        );

        console.log(res.data);
        setListings(res.data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchListings();
  }, []);

  const activities = [
    { id: 1, text: "Listed 'Concepts of Physics' for sale", time: "2 hours ago", icon: PlusCircle, color: "text-emerald-400" },
    { id: 2, text: "Rental request received for 'Atomic Habits'", time: "5 hours ago", icon: Clock, color: "text-amber-400" },
    { id: 3, text: "Updated price for 'EE Handbook'", time: "Yesterday", icon: Edit3, color: "text-cyan-400" },
    { id: 4, text: "Book 'Grey's Anatomy' marked as Sold", time: "2 days ago", icon: ShoppingBag, color: "text-teal-400" },
  ];

  return (
    <div className="min-h-screen bg-[#080E10] font-sans text-slate-300 pb-20 relative overflow-hidden isolation-isolate">
      
      {/* PaperTrail Aurora System Graphics & Micro Styles */}
      <style>{`
        @keyframes aurora-slow-flow {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(40px, -40px) scale(1.15) rotate(90deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        .animate-aurora-bg {
          animation: aurora-slow-flow 20s infinite alternate ease-in-out;
        }
        .aurora-glass-panel {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-interactive-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-interactive-card:hover {
          transform: translateY(-4px);
          border-color: rgba(16, 185, 129, 0.25);
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.6), 0 0 30px -5px rgba(16, 185, 129, 0.1);
        }
      `}</style>

      {/* Decorative Technical Layout Layers */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-bg pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-bg pointer-events-none -z-10" style={{ animationDelay: '-5s' }} />

      {/* 1. PAGE HEADER */}
      <div className="backdrop-blur-md bg-[#080E10]/60 border-b border-slate-800/40 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 text-white p-3 rounded-2xl shadow-lg shadow-emerald-950/40 transition-transform duration-300 hover:rotate-6">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl antialiased">My Listings</h1>
              <p className="text-slate-400 text-sm mt-1 font-medium">Manage your active, sold, and rental inventory.</p>
            </div>
          </div>
          
          <div className="relative group/btn">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
            <Link 
              to="/add-book" 
              className="relative inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md flex-shrink-0 active:scale-[0.98]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Book</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-10">
        
        {/* 2. STATISTICS SECTION */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="aurora-glass-panel p-5 rounded-[22px] shadow-lg flex items-center gap-4 border border-slate-800/40">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl border flex items-center justify-center shadow-inner`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1.5">{stat.label}</p>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* 3. LISTINGS GRID AND FILTER (COL-SPAN 3) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search and Filter Bar */}
            <div className="aurora-glass-panel p-4 rounded-2xl border border-slate-800/40 shadow-md flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search your listings..." 
                  className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all"
                />
              </div>
              
              <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                <div className="relative rounded-xl p-[1px] bg-slate-800">
                  <select className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8">
                    <option>All Types</option>
                    <option>Sell</option>
                    <option>Rent</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>

                <div className="relative rounded-xl p-[1px] bg-slate-800">
                  <select className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8">
                    <option>Active</option>
                    <option>Sold</option>
                    <option>Rented</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid */}
            {listings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {listings.map((item) => (
                  <div key={item.listing_id} className="aurora-glass-panel aurora-interactive-card rounded-[24px] overflow-hidden flex flex-col group relative border border-slate-800/40">
                    
                    <div className="relative aspect-[4/5] bg-slate-950 overflow-hidden border-b border-slate-900/50">
                      <img src="https://placehold.co/400x500?text=PaperTrail" alt={item.title} className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.95]" />
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border shadow-sm backdrop-blur-md ${
                          item.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                          item.status === 'Sold' ? 'bg-slate-900/90 text-slate-400 border-slate-800' :
                          'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col relative z-10">
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <h4 className="font-bold text-slate-200 text-base leading-snug line-clamp-1 group-hover:text-emerald-400 transition-colors duration-300">{item.title}</h4>
                        <button className="text-slate-500 hover:text-emerald-400 p-1 hover:bg-slate-900/50 rounded-lg transition-all">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 font-semibold mb-4.5">by {item.author_name}</p>
                      
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        <span className="text-[9px] font-black uppercase tracking-wider bg-slate-900 border border-slate-800 text-slate-400 px-2.5 py-0.5 rounded-md">Book</span>
                        <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-md">{item.listing_type}</span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-900 mt-auto">
                        <div className="flex flex-col">
                          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Pricing</p>
                          <p className="text-sm font-black text-slate-200 tracking-tight">
                            {item.selling_price > 0 ? `₹${item.selling_price}` : "---"}
                            {item.rent_price_per_day > 0 && <span className="text-slate-500 font-medium text-xs ml-1.5">/ ₹{item.rent_price_per_day} (Rent)</span>}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 mt-5">
                        <button className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/20 text-slate-300 hover:text-emerald-400 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 shadow-sm active:scale-[0.98]">
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button className="flex items-center justify-center gap-2 bg-slate-950 hover:bg-rose-500/10 border border-slate-900 hover:border-rose-500/20 text-slate-500 hover:text-rose-400 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 shadow-sm active:scale-[0.98]">
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="aurora-glass-panel rounded-[32px] border border-dashed border-slate-800/60 p-16 sm:p-24 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.01] to-transparent pointer-events-none" />
                <div className="bg-slate-900 border border-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-500 shadow-inner">
                  <Inbox className="w-8 h-8" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">You haven't listed any books yet</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8 font-medium">Start turning your old books into cash or helping others find affordable reads.</p>
                
                <div className="inline-block relative group/emptybtn">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/emptybtn:opacity-50 transition duration-300" />
                  <Link to="/add-book" className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg inline-block transition-all duration-300 active:scale-[0.98]">
                    Create Your First Listing
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 4. RECENT ACTIVITY PANEL (COL-SPAN 1) */}
          <aside className="space-y-6">
            <div className="aurora-glass-panel rounded-[24px] border border-slate-800/40 p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-800/40">
                <h3 className="font-bold text-slate-200 text-xs uppercase tracking-widest flex items-center gap-2.5 antialiased">
                  <ArrowUpRight className="w-4 h-4 text-emerald-400" /> Recent Activity
                </h3>
              </div>
              
              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800/60">
                {activities.map((act) => (
                  <div key={act.id} className="relative flex gap-4 pl-8 group/timeline">
                    <div className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[#080E10] border border-slate-800 flex items-center justify-center z-10 group-hover/timeline:border-emerald-500/30 transition-colors duration-300 shadow-sm">
                      <act.icon className={`w-3 h-3 ${act.color}`} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-300 leading-snug antialiased transition-colors duration-200 group-hover/timeline:text-slate-100">{act.text}</p>
                      <p className="text-[9px] text-slate-500 font-bold mt-1.5 uppercase tracking-wider">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-8 text-[11px] font-bold uppercase tracking-widest text-emerald-400 hover:text-cyan-400 transition-colors duration-200 py-3 border-t border-slate-800/60 text-center">
                View All Notification History
              </button>
            </div>

            {/* Quick Tips Box */}
            <div className="bg-[#0B1B1E] border border-emerald-950 rounded-[24px] p-6 text-white relative overflow-hidden shadow-xl">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-emerald-400 shadow-inner">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm mb-2 tracking-tight">Pro Seller Tip</h4>
              <p className="text-[11px] text-slate-400 font-medium leading-relaxed antialiased">
                Listings with clear photos of the ISBN and book condition sell 40% faster on PaperTrail.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}