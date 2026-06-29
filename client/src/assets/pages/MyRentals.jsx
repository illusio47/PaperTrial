import React, { useState, useEffect } from 'react';
import api from "../../api/axios";
import { Link } from 'react-router-dom';
import { 
  Calendar, Search, Filter, Clock, CheckCircle2, AlertTriangle, 
  IndianRupee, MessageSquare, History, ArrowRight, ShieldAlert, 
  ChevronRight, RefreshCw, BookOpen, Star, HelpCircle 
} from 'lucide-react';

export default function MyRentals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    api
      .get("http://localhost:5000/api/rentals/1")
      .then((res) => {
        console.log(res.data);

        const formattedRentals = res.data.map((r) => {
          const dueDate = new Date(r.due_date);
          const daysRemaining = Math.ceil(
            (dueDate - new Date()) /
            (1000 * 60 * 60 * 24)
          );

          return {
            id: r.rental_id,
            title: r.title,
            rentalFee: Number(r.rental_fee),
            status: r.rental_status === "ACTIVE" ? "Active" : "Returned",
            startDate: new Date(r.start_date).toLocaleDateString(),
            dueDate: new Date(r.due_date).toLocaleDateString(),
            daysRemaining,
            owner: "Book Owner",
            author: "Unknown",
            image: "https://picsum.photos/200/300"
          };
        });

        setRentals(formattedRentals);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const recommendedToRent = [
    { id: 301, title: 'Clean Code', author: 'Robert C. Martin', rate: '₹12/day', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400' },
    { id: 302, title: 'Sapiens', author: 'Yuval Noah Harari', rate: '₹10/day', image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
    { id: 303, title: 'Atomic Habits', author: 'James Clear', rate: '₹8/day', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 304, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', rate: '₹5/day', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
  ];

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Returned':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Overdue':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20 animate-pulse';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const activeRentals = rentals.filter(r => r.status === 'Active' || r.status === 'Overdue');
  const rentalHistory = rentals.filter(r => r.status === 'Returned');
  
  const filteredRentals = activeRentals.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const upcomingDeadlines = activeRentals.filter(r => r.daysRemaining <= 7);

  return (
    <div className="min-h-screen bg-[#080E10] font-sans text-slate-300 pb-20 relative overflow-hidden isolation-isolate">
      {/* PaperTrail Aurora System Graphics and Micro Styles */}
      <style>{`
        @keyframes aurora-shift {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(50px, -40px) scale(1.15) rotate(45deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        .animate-aurora-glow {
          animation: aurora-shift 20s infinite alternate ease-in-out;
        }
        .aurora-panel {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-card-interactive {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-card-interactive:hover {
          transform: translateY(-4px);
          border-color: rgba(16, 185, 129, 0.25);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -5px rgba(16, 185, 129, 0.1);
        }
        .aurora-input-wrapper {
          position: relative;
          border-radius: 12px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
        }
        .aurora-input-wrapper:focus-within {
          background: linear-gradient(90deg, #10b981, #06b6d4);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>

      {/* Dynamic Background System */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-glow pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-glow pointer-events-none -z-10" style={{ animationDelay: '-6s' }} />

      {/* ==================== 1. HEADER MODULE ==================== */}
      <div className="backdrop-blur-md bg-[#080E10]/70 border-b border-slate-800/40 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 p-2.5 rounded-xl shadow-lg text-white">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white antialiased">My Rentals</h1>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Track active rental periods, due dates, and return confirmation chains.</p>
            </div>
          </div>
          <Link to="/" className="inline-flex items-center justify-center bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 self-start sm:self-center active:scale-[0.98]">
            Find More Books to Rent
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 w-full flex-grow">

        {/* ==================== 2. METRIC STRIPS ==================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Active Rentals", value: activeRentals.filter(r => r.status === 'Active').length, icon: Clock, bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" },
            { label: "Returned Books", value: rentalHistory.length, icon: CheckCircle2, bg: "bg-blue-500/10 text-blue-400 border-blue-500/10" },
            { label: "Overdue Alerts", value: activeRentals.filter(r => r.status === 'Overdue').length, icon: AlertTriangle, bg: "bg-rose-500/10 text-rose-400 border-rose-500/10" },
            { label: "Rental Spending", value: `₹${rentals.reduce((acc, curr) => acc + curr.rentalFee, 0)}`, icon: IndianRupee, bg: "bg-teal-500/10 text-teal-400 border-teal-500/10" },
          ].map((stat, i) => (
            <div key={i} className="aurora-panel p-5 rounded-[22px] flex items-center gap-4 border border-slate-800/40 shadow-xl group transition-all duration-300 hover:border-slate-700/40">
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

        {/* Split Framework Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* ==================== LEFT PANELS: ACTIVE RENTALS ==================== */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search Filter Strip */}
            <div className="aurora-panel p-4 rounded-2xl border border-slate-800/40 shadow-lg flex flex-col sm:flex-row gap-3">
              <div className="aurora-input-wrapper flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Filter active rentals by title or owner..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2.5 text-xs font-medium focus:outline-none"
                />
              </div>
              <div className="relative rounded-xl p-[1px] bg-slate-800 flex-shrink-0">
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8 w-full"
                >
                  <option value="All" className="bg-[#0B1416]">All Active States</option>
                  <option value="Active" className="bg-[#0B1416]">Active Only</option>
                  <option value="Overdue" className="bg-[#0B1416]">Overdue Only</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            {/* Core Card Loop */}
            <div className="space-y-5">
              {filteredRentals.length > 0 ? (
                filteredRentals.map((rental) => (
                  <div key={rental.id} className="aurora-panel aurora-card-interactive rounded-[24px] overflow-hidden p-5 flex flex-col md:flex-row gap-6 border border-slate-800/40 shadow-xl group relative">
                    <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-emerald-500/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    {/* Cover Asset */}
                    <div className="w-24 h-32 bg-slate-950 rounded-xl overflow-hidden border border-slate-800/60 shadow-md flex-shrink-0 mx-auto md:mx-0">
                      <img src={rental.image} alt={rental.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    {/* Metadata Content Split */}
                    <div className="flex-1 flex flex-col justify-between min-w-0 relative z-10">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <span className={`px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase border tracking-wider backdrop-blur-md ${getStatusStyles(rental.status)}`}>
                            {rental.status}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-slate-500 tracking-wide">{rental.id}</span>
                        </div>
                        <h3 className="font-bold text-slate-100 text-base leading-snug truncate group-hover:text-emerald-400 transition-colors duration-300">{rental.title}</h3>
                        <p className="text-xs text-slate-500 font-semibold mt-1 mb-4">by {rental.author} • Owner: <strong className="text-slate-400 font-bold">{rental.owner}</strong></p>
                      </div>

                      {/* Date & Pricing Breakdown Table Block */}
                      <div className="grid grid-cols-3 gap-3 bg-[#0A1214] p-3 rounded-xl border border-slate-900 text-center mb-4.5 shadow-inner">
                        <div>
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Borrowed</span>
                          <span className="text-xs font-bold text-slate-300">{rental.startDate}</span>
                        </div>
                        <div className="border-x border-slate-800/80 px-1">
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Return Due</span>
                          <span className={`text-xs font-bold ${rental.status === 'Overdue' ? 'text-rose-400' : 'text-slate-300'}`}>{rental.dueDate}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Term Fee</span>
                          <span className="text-xs font-black text-slate-100">₹{rental.rentalFee}</span>
                        </div>
                      </div>

                      {/* VISUAL PROGRESS TIMELINE COMPONENT */}
                      <div className="mb-5 px-1">
                        <div className="relative w-full h-1 bg-slate-800 rounded-full flex justify-between items-center">
                          <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all" style={{ 
                            width: rental.status === 'Overdue' ? '100%' : rental.daysRemaining < 5 ? '80%' : '40%' 
                          }} />
                          <div className="w-2 h-2 rounded-full bg-emerald-500 border border-slate-900 shadow-sm" />
                          <div className={`w-2 h-2 rounded-full transition-colors border border-slate-900 ${rental.status === 'Overdue' ? 'bg-rose-500' : 'bg-emerald-400'}`} />
                          <div className={`w-2 h-2 rounded-full border border-slate-900 ${rental.status === 'Overdue' ? 'bg-rose-500 animate-ping' : 'bg-slate-700'}`} />
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-slate-500 mt-2">
                          <span>Started</span>
                          <span className={rental.status === 'Overdue' ? 'text-rose-400 font-extrabold' : 'text-emerald-400'}>
                            {rental.status === 'Overdue' ? 'Overdue!' : `${rental.daysRemaining} days left`}
                          </span>
                          <span>Due Term</span>
                        </div>
                      </div>

                      {/* Action Triggers */}
                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-900">
                        <button className="flex-1 min-w-[120px] bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold uppercase tracking-widest py-2.5 rounded-xl transition-all duration-300 shadow-md shadow-emerald-950/40 active:scale-[0.98]">
                          Mark Returned
                        </button>
                        <button className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-1.5 active:scale-[0.98]">
                          <RefreshCw className="w-3.5 h-3.5 text-emerald-400" /> Extend Term
                        </button>
                        <button className="p-2.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-200 border border-slate-800 transition-all duration-200 active:scale-[0.95]">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  </div>
                ))
              ) : (
                /* EMPTY STATE PROMPT */
                <div className="aurora-glass rounded-[32px] border border-dashed border-slate-800/60 p-16 text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.01] to-transparent pointer-events-none" />
                  <div className="bg-slate-900 border border-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-500 shadow-inner">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">No active rentals</h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto mb-6 font-medium leading-relaxed">You don't have any books checked out at the moment or filters yielded zero results.</p>
                  <Link to="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all duration-300 active:scale-[0.98]">
                    Browse Rental Directory
                  </Link>
                </div>
              )}
            </div>

            {/* ==================== RENTAL HISTORY ARCHIVE ==================== */}
            <section className="aurora-panel p-5 rounded-[24px] border border-slate-800/40 shadow-lg">
              <h3 className="font-bold text-xs uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2 antialiased">
                <History className="w-4 h-4 text-emerald-400" /> Completed Return Archive
              </h3>
              <div className="divide-y divide-slate-800/60">
                {rentalHistory.map((hist) => (
                  <div key={hist.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group/item">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img src={hist.image} alt={hist.title} className="w-10 h-12 object-cover bg-slate-950 rounded-lg flex-shrink-0 border border-slate-800/60 shadow-sm" />
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-200 text-sm truncate group-hover/item:text-emerald-400 transition-colors duration-200">{hist.title}</h4>
                        <p className="text-[10px] text-slate-500 font-bold mt-1.5 uppercase tracking-wider">Returned on {hist.returnDate} • Closed via System</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-sm font-black text-slate-200 block">₹{hist.rentalFee}</span>
                      <span className="text-[9px] font-black uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/10 px-2 py-0.5 rounded-md mt-1 inline-block shadow-sm">Settled</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ==================== RIGHT PANELS: DEADLINES + RECS ==================== */}
          <div className="space-y-6">
            
            {/* UPCOMING DUE DATES PANEL */}
            <div className="aurora-panel p-5 rounded-[24px] border border-slate-800/40 shadow-lg">
              <h3 className="font-bold text-xs uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2 antialiased">
                <ShieldAlert className="w-4 h-4 text-rose-400" /> Critical Deadline Logs
              </h3>
              <div className="space-y-3">
                {upcomingDeadlines.map((item) => (
                  <div key={item.id} className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 transition-colors duration-300 ${
                    item.status === 'Overdue' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-amber-500/5 border-amber-500/20'
                  }`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-slate-300 line-clamp-1">{item.title}</p>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md shadow-sm ${
                        item.status === 'Overdue' ? 'bg-rose-600 text-white animate-pulse' : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                      }`}>
                        {item.status === 'Overdue' ? 'Overdue' : 'Due Soon'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-500 pt-2 border-t border-dashed border-slate-800/60">
                      <span>Deadline: <strong className="font-bold text-slate-400">{item.dueDate}</strong></span>
                      <span className={item.status === 'Overdue' ? 'text-rose-400 font-extrabold' : 'text-amber-400 font-bold'}>
                        {item.status === 'Overdue' ? 'Fines Accruing' : `${item.daysRemaining}d left`}
                      </span>
                    </div>
                  </div>
                ))}
                {upcomingDeadlines.length === 0 && (
                  <p className="text-xs text-slate-500 font-semibold text-center py-4">No rentals due within the next 7 days.</p>
                )}
              </div>
            </div>

            {/* RENTAL RECOMMENDATIONS PANEL */}
            <div className="bg-[#090F11] border border-slate-800/40 rounded-[24px] p-5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-4 relative z-10 pb-2 border-b border-slate-800/40">
                <h3 className="text-xs font-black uppercase tracking-widest text-emerald-400">Rent Again</h3>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-sm font-black text-slate-200 tracking-tight mb-4 relative z-10 antialiased">Recommended Books to Rent Again</p>
              
              <div className="space-y-3 relative z-10">
                {recommendedToRent.map((rec) => (
                  <div key={rec.id} className="flex gap-3 bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/40 p-2.5 rounded-xl transition-all duration-300 group/rec cursor-pointer hover:bg-slate-900/80">
                    <img src={rec.image} alt={rec.title} className="w-9 h-12 object-cover rounded-md bg-slate-950 border border-slate-800 flex-shrink-0 shadow-sm" />
                    <div className="min-w-0 flex flex-col justify-between py-0.5 flex-1">
                      <h4 className="text-xs font-bold text-slate-300 truncate group-hover/rec:text-emerald-400 transition-colors duration-200">{rec.title}</h4>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1 font-semibold">
                        <span className="font-mono text-emerald-400 font-bold">{rec.rate}</span>
                        <div className="flex items-center gap-0.5 text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/5"><Star className="w-2.5 h-2.5 fill-amber-400" /> 4.9</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </main>

      {/* ==================== 4. FOOTER ==================== */}
      <footer className="bg-[#050809] text-slate-500 border-t border-slate-900 py-12 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 text-xs font-medium">
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Rental Policy</h5>
            <p className="text-slate-500 leading-relaxed max-w-xs font-normal">
              Automated reminders and return confirmations preserve trust networks across digital library hubs.
            </p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Support Channel</h5>
            <p className="text-emerald-400 font-semibold tracking-wide">returns@papertrail.com</p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Help Docs</h5>
            <ul className="space-y-2.5">
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Extension Protocols</Link></li>
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Late Fee Calculator</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Regulations</h5>
            <ul className="space-y-2.5">
              <li><Link to="/terms" className="hover:text-emerald-400 transition-colors">Peer Compliance</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-950 mt-10 pt-6 text-center text-slate-600 text-[11px] font-normal tracking-wide">
          <p>© {new Date().getFullYear()} PaperTrail. Modular Rental Tracking & Communication Network.</p>
        </div>
      </footer>

    </div>
  );
}