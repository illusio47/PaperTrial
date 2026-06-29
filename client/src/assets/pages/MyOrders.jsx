import React, { useState, useEffect } from 'react';
import api from "../../api/axios";
import { Link } from 'react-router-dom';
import {
  ShoppingBag, Search, ChevronUp, ChevronDown, Download, MessageSquare,
  CheckCircle2, Clock, XCircle, CreditCard, MapPin,
  ArrowRight, Star, ShoppingCart, Info
} from "lucide-react";

export default function MyOrders() {
  // Toggle state for expandable order details panels
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    api
      .get("http://localhost:5000/api/orders/1")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // Realistic Dummy Orders Data Array (6 entries)
  const [orders, setOrders] = useState([]);

  // Recommendations Dummy Array (4 entries)
  const recommendations = [
    { id: 201, title: 'Clean Code', author: 'Robert C. Martin', price: 400, image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400' },
    { id: 202, title: 'Sapiens', author: 'Yuval Noah Harari', price: 290, image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
    { id: 203, title: 'Atomic Habits', author: 'James Clear', price: 250, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 204, title: 'The Alchemist', author: 'Paulo Coelho', price: 120, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
  ];

  // Toggle expandable detail panel
  const toggleOrderDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  // Status Styling Dictionary
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: CheckCircle2 };
      case 'Confirmed':
        return { bg: 'bg-blue-500/10 text-blue-400 border-blue-500/20', icon: Info };
      case 'Pending':
        return { bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', icon: Clock };
      case 'Cancelled':
        return { bg: 'bg-rose-500/10 text-rose-400 border-rose-500/20', icon: XCircle };
      default:
        return { bg: 'bg-slate-800 text-slate-400 border-slate-700', icon: Info };
    }
  };

  // Filter Logic Implementation
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.title.toLowerCase().includes(searchTerm.toLowerCase()) || order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#080E10] font-sans text-slate-300 flex flex-col overflow-hidden relative isolation-isolate">
      {/* PaperTrail Aurora Animations Inject */}
      <style>{`
        @keyframes aurora-flow {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(50px, -30px) scale(1.15) rotate(45deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        .animate-aurora-blend {
          animation: aurora-flow 22s infinite alternate ease-in-out;
        }
        .aurora-glass {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-input-glow {
          position: relative;
          border-radius: 12px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
        }
        .aurora-input-glow:focus-within {
          background: linear-gradient(90deg, #10b981, #06b6d4);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>

      {/* Background Decorative Structural Grids */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-blend pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-blend pointer-events-none -z-10" style={{ animationDelay: '-6s' }} />

      {/* ==================== 1. PAGE HEADER ==================== */}
      <div className="backdrop-blur-md bg-[#080E10]/70 border-b border-slate-800/40 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 p-2.5 rounded-xl shadow-lg text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white antialiased">My Orders</h1>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Track your purchases, manage rentals and review invoices.</p>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl self-start sm:self-center uppercase tracking-widest shadow-inner">
            Total Purchase Invoices: <span className="text-emerald-400 font-black">{orders.length} Accounts</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full relative z-10">
        
        {/* ==================== 2. STATISTICS METRIC GRID ==================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Total Orders", value: "06", icon: ShoppingBag, bg: "bg-slate-900 text-slate-400 border-slate-800/60" },
            { label: "Completed", value: "04", icon: CheckCircle2, bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" },
            { label: "Pending Verification", value: "01", icon: Clock, bg: "bg-amber-500/10 text-amber-400 border-amber-500/10" },
            { label: "Total Spent", value: "₹3,260", icon: CreditCard, bg: "bg-teal-500/10 text-teal-400 border-teal-500/10" },
          ].map((metric, i) => (
            <div key={i} className="aurora-glass p-5 rounded-[22px] flex items-center gap-4 border border-slate-800/40 shadow-xl group transition-all duration-300 hover:border-slate-700/40">
              <div className={`${metric.bg} p-3 rounded-xl border flex items-center justify-center shadow-inner`}>
                <metric.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">{metric.label}</span>
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">{metric.value}</span>
              </div>
            </div>
          ))}
        </section>

        {/* ==================== 3. SEARCH AND FILTERS LAYER ==================== */}
        <section className="aurora-glass p-4 rounded-2xl border border-slate-800/40 shadow-lg flex flex-col md:flex-row gap-3 mb-8">
          <div className="aurora-input-glow flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text" 
              placeholder="Search by book title or Order ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2.5 text-xs font-medium focus:outline-none"
            />
          </div>
          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            <div className="relative rounded-xl p-[1px] bg-slate-800">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8"
              >
                <option value="All" className="bg-[#0B1416]">All Statuses</option>
                <option value="Pending" className="bg-[#0B1416]">Pending</option>
                <option value="Confirmed" className="bg-[#0B1416]">Confirmed</option>
                <option value="Delivered" className="bg-[#0B1416]">Delivered</option>
                <option value="Cancelled" className="bg-[#0B1416]">Cancelled</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            <div className="relative rounded-xl p-[1px] bg-slate-800">
              <select className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8">
                <option className="bg-[#0B1416]">Newest First</option>
                <option className="bg-[#0B1416]">Oldest First</option>
                <option className="bg-[#0B1416]">Highest Amount</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. ORDERS LIST CORE COMPONENT ==================== */}
        <section className="space-y-4 mb-16">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => {
              const BadgeConfig = getStatusBadge(order.status);
              const StatusIcon = BadgeConfig.icon;
              const isExpanded = expandedOrderId === order.id;

              return (
                <div key={order.id} className="aurora-glass rounded-[24px] border border-slate-800/40 shadow-xl overflow-hidden transition-all duration-300 hover:border-slate-700/40 group">
                  
                  {/* Master Info Summary Row */}
                  <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative">
                    <div className="flex gap-4 items-start lg:items-center">
                      <div className="w-16 h-20 bg-slate-950 rounded-xl overflow-hidden border border-slate-800/60 shadow-md flex-shrink-0">
                        <img src={order.image} alt={order.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border backdrop-blur-md ${BadgeConfig.bg}`}>
                            <StatusIcon className="w-3 h-3" /> {order.status}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-slate-500 tracking-wide">{order.id}</span>
                        </div>
                        <h3 className="font-bold text-slate-100 text-base tracking-tight truncate group-hover:text-emerald-400 transition-colors duration-300">{order.title}</h3>
                        <p className="text-xs text-slate-500 font-semibold mt-1">by {order.author} • Seller: <strong className="text-slate-400 font-bold">{order.seller}</strong></p>
                      </div>
                    </div>

                    {/* Meta Price / Actions Grid */}
                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6 border-t border-slate-800/40 pt-4 lg:pt-0 lg:border-none">
                      <div className="lg:text-right">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Price Paid</span>
                        <span className="text-lg font-black text-slate-100 tracking-tight">₹{order.pricePaid}</span>
                        <span className="text-[10px] text-slate-500 font-semibold block mt-1 uppercase tracking-wide">{order.purchaseDate}</span>
                      </div>
                      
                      {/* Operational CTA Controls */}
                      <div className="flex flex-wrap items-center gap-2">
                        <button className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 border border-slate-800 active:scale-95">
                          <Download className="w-3.5 h-3.5 text-emerald-400" /> <span className="hidden sm:inline">Receipt</span>
                        </button>
                        <button className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 border border-slate-800 active:scale-95">
                          <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> <span className="hidden sm:inline">Seller</span>
                        </button>
                        <button 
                          onClick={() => toggleOrderDetails(order.id)}
                          className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-sm border border-emerald-500/10"
                        >
                          <span>Details</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 ml-1" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* ==================== 5. EXPANDABLE ORDER DETAILS PANEL ==================== */}
                  {isExpanded && (
                    <div className="border-t border-slate-800/40 bg-[#070D0E]/60 p-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-medium text-slate-400 animate-fadeIn">
                      <div className="bg-[#0B1416] p-4 rounded-xl border border-slate-800/60 shadow-inner">
                        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest block mb-2 flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-emerald-400" /> Handover/Delivery Address
                        </span>
                        <p className="text-slate-300 font-semibold leading-relaxed mt-1.5">{order.deliveryAddress}</p>
                      </div>
                      <div className="bg-[#0B1416] p-4 rounded-xl border border-slate-800/60 shadow-inner space-y-3">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest block">Quantity Invoiced</span>
                          <p className="text-slate-200 font-extrabold mt-1">{order.quantity} Book Copy</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest block">Payment Framework</span>
                          <p className="text-slate-200 font-extrabold mt-1 flex items-center gap-1.5">
                            <CreditCard className="w-4 h-4 text-cyan-400" /> {order.paymentMethod}
                          </p>
                        </div>
                      </div>
                      <div className="bg-[#0B1416] p-4 rounded-xl border border-slate-800/60 shadow-inner flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest block">Transaction Reference</span>
                          <code className="text-emerald-400 font-mono font-bold block mt-1.5 antialiased">{order.transactionId}</code>
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium mt-4 border-t border-slate-800/80 pt-2">
                          Need verification support? <Link to="/help" className="text-cyan-400 font-bold hover:underline">Open dispute token</Link>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          ) : (
            /* ==================== EMPTY STATE PROMPT ==================== */
            <div className="aurora-glass rounded-[32px] border border-dashed border-slate-800/60 p-16 sm:p-24 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.01] to-transparent pointer-events-none" />
              <div className="bg-slate-900 border border-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 text-slate-500 shadow-inner">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">No orders found</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8 font-medium">You haven't purchased any items yet or filters don't yield matching histories.</p>
              
              <div className="inline-block relative group/emptybtn">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/emptybtn:opacity-50 transition duration-300" />
                <Link to="/" className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-lg flex items-center gap-2 transition-all duration-300 active:scale-[0.98]">
                  <ShoppingCart className="w-4 h-4" /> <span>Browse Books</span>
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* ==================== 6. RECOMMENDED BOOKS (BASED ON PURCHASES) ==================== */}
        <section className="bg-[#090F11] border border-slate-800/40 rounded-[32px] p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8 relative z-10 pb-4 border-b border-slate-800/60">
            <div>
              <span className="text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full tracking-widest shadow-sm">Algorithmic Match</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-100 mt-3 tracking-tight antialiased">Recommended Based on Your Purchases</h3>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest text-emerald-400 hover:text-cyan-400 flex items-center gap-1.5 transition-colors duration-300 group/all self-start sm:self-auto">
              <span>Explore All</span> <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/all:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {recommendations.map((rec) => (
              <div key={rec.id} className="bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/40 backdrop-blur-md rounded-2xl p-4 flex sm:flex-col gap-4 sm:gap-4 transition-all duration-400 group/rec hover:-translate-y-1 hover:shadow-xl">
                <div className="w-16 sm:w-full aspect-[3/4] bg-slate-950 rounded-xl overflow-hidden border border-slate-800/60 shadow-md flex-shrink-0">
                  <img src={rec.image} alt={rec.title} className="w-full h-full object-cover transition-transform duration-500 group-hover/rec:scale-105 group-hover/rec:brightness-[0.95]" />
                </div>
                <div className="flex flex-col justify-between flex-1 min-w-0 sm:pt-1">
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm tracking-tight line-clamp-1 group-hover/rec:text-emerald-400 transition-colors duration-300">{rec.title}</h4>
                    <p className="text-xs text-slate-500 font-semibold mt-1 truncate">by {rec.author}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm font-black text-emerald-400">₹{rec.price}</span>
                    <div className="flex items-center gap-1 text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/10">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span className="text-[10px] font-black">4.8</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ==================== 7. FOOTER ==================== */}
      <footer className="bg-[#050809] text-slate-500 border-t border-slate-900 py-12 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 text-xs font-medium">
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">About Invoicing</h5>
            <p className="text-slate-500 leading-relaxed max-w-xs font-normal">
              All transactions listed are verified peer-to-peer exchanges matching decentralized campus inventories.
            </p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Support Channel</h5>
            <p className="text-emerald-400 font-semibold tracking-wide">disputes@papertrail.com</p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Help Documentation</h5>
            <ul className="space-y-2.5">
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Download Invoices</Link></li>
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Escalate Counterfeits</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Regulations</h5>
            <ul className="space-y-2.5">
              <li><Link to="/privacy" className="hover:text-emerald-400 transition-colors">Data Encryption Laws</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-950 mt-10 pt-6 text-center text-slate-600 text-[11px] font-normal tracking-wide">
          <p>© {new Date().getFullYear()} PaperTrail. Secure Peer Book Exchange Network Ledger.</p>
        </div>
      </footer>

    </div>
  );
}