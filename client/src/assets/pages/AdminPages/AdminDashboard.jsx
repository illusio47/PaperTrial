import { useEffect, useState } from "react";
import api from "../../../api/axios";

import React from 'react';
import { Link } from "react-router-dom";
import { 
  Users, BookOpen, ShoppingBag, 
  Calendar, AlertTriangle, 
  IndianRupee, ArrowLeft, ChevronRight, 
  TrendingUp, ShieldAlert, 
  PlusCircle, BarChart3 
} from 'lucide-react';

import AdminLayout from "../../components/Admin/AdminLayout";

export default function AdminDashboard() {
  // Map activities to specific contextual badges/icons
  const activities = [
    { text: "New user registered on platform", time: "2 mins ago", type: "user" },
    { text: "New book listed for sale ('The Alchemist')", time: "15 mins ago", type: "book" },
    { text: "Book rented successfully (1-month term)", time: "1 hour ago", type: "rental" },
    { text: "Report submitted for review (Incomplete description)", time: "3 hours ago", type: "report" },
  ];

  const statConfig = {
    totalUsers: {
      title: "Total Users",
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20"
    },
    totalBooks: {
      title: "Total Books",
      icon: BookOpen,
      color: "text-teal-400",
      bg: "bg-teal-500/10 border-teal-500/20"
    },
    totalOrders: {
      title: "Total Orders",
      icon: ShoppingBag,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    totalReports: {
      title: "Pending Reports",
      icon: AlertTriangle,
      color: "text-rose-400",
      bg: "bg-rose-500/10 border-rose-500/20"
    }
  };

  const [recentUsers, setRecentUsers] = useState([]);

  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 0,
    totalBooks: 0,
    totalOrders: 0,
    totalReports: 0
  });

  useEffect(() => {
    api
      .get("http://localhost:5000/api/admin/stats")
      .then((res) => {
        setDashboardStats(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    api
      .get("http://localhost:5000/api/admin/recent-users")
      .then((res) => {
        setRecentUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#080E10] text-slate-300 font-sans relative overflow-hidden isolation-isolate">
      {/* PaperTrail Aurora System Visual Framework Styles */}
      <style>{`
        @keyframes aurora-mesh-shift {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, -30px) scale(1.15); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-aurora-dashboard {
          animation: aurora-mesh-shift 25s infinite alternate ease-in-out;
        }
        .aurora-glass-card {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-glass-card:hover {
          border-color: rgba(16, 185, 129, 0.2);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6);
        }
      `}</style>

      {/* Decorative Aurora Layout Components */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[130px] animate-aurora-dashboard pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/10 blur-[120px] animate-aurora-dashboard pointer-events-none -z-10" style={{ animationDelay: '-7s' }} />

      <AdminLayout>
        {/* Main Component Wrapper with Premium Spacing */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* HEADING ZONE */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800/60">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
                Dashboard Overview
              </h2>
              <p className="text-slate-400 mt-1.5 text-xs sm:text-sm font-medium">
                System monitoring, content verification, and platform metrics.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl self-start sm:self-center shadow-inner flex items-center gap-2">
              <span>System Status:</span> 
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>Operational</span>
              </span>
            </div>
          </div>

          {/* 1. METRICS/STATS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {Object.entries(dashboardStats).map(([key, value]) => {
              const item = {
                ...statConfig[key],
                value
              };
              const IconComponent = item.icon;

              return (
                <div
                  key={key}
                  className="aurora-glass-card rounded-[22px] p-6 flex items-center justify-between group relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      {item.title}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mt-1.5 tracking-tight group-hover:text-emerald-400 transition-colors duration-300">
                      {item.value}
                    </h3>
                  </div>
                  <div className={`${item.bg} ${item.color} p-3 rounded-xl border flex items-center justify-center shadow-inner transition-transform duration-300 group-hover:scale-105`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2. ACTIONS AND ACTIVITIES SPLIT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* QUICK ACTIONS SECTION */}
            <div className="lg:col-span-1 space-y-6 flex flex-col">
              <div className="aurora-glass-card rounded-[24px] p-6 flex flex-col flex-1">
                <div className="mb-6 pb-2 border-b border-slate-800/40">
                  <h3 className="font-bold text-slate-200 text-sm tracking-wide antialiased">
                    Quick Navigation
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">Direct routing controls for moderation modules.</p>
                </div>

                <div className="space-y-3 flex-1 flex flex-col justify-start">
                  <Link 
                    to="/admin/users" 
                    className="w-full flex items-center justify-between bg-slate-900/40 hover:bg-slate-900 border border-slate-800/60 hover:border-slate-700/60 text-slate-300 hover:text-white px-4 py-3.5 rounded-xl transition-all duration-300 group text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
                      <span>Manage Users</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>

                  <Link 
                    to="/admin/listings" 
                    className="w-full flex items-center justify-between bg-slate-900/40 hover:bg-slate-900 border border-slate-800/60 hover:border-slate-700/60 text-slate-300 hover:text-white px-4 py-3.5 rounded-xl transition-all duration-300 group text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                      <span>Manage Listings</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>

                  <Link 
                    to="/admin/reports" 
                    className="w-full flex items-center justify-between bg-slate-900/40 hover:bg-slate-900 border border-slate-800/60 hover:border-slate-700/60 text-slate-300 hover:text-white px-4 py-3.5 rounded-xl transition-all duration-300 group text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <ShieldAlert className="w-4 h-4 text-slate-500 group-hover:text-rose-400 transition-colors" />
                      <span>View Reports</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>

                  <Link 
                    to="/admin/analytics" 
                    className="w-full flex items-center justify-between bg-slate-900/40 hover:bg-slate-900 border border-slate-800/60 hover:border-slate-700/60 text-slate-300 hover:text-white px-4 py-3.5 rounded-xl transition-all duration-300 group text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <BarChart3 className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                      <span>Platform Analytics</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all duration-300" />
                  </Link>
                </div>
              </div>

              {/* RECENT USERS TABLE BLOCK */}
              <div className="aurora-glass-card rounded-[24px] p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
                <h3 className="font-bold text-slate-200 text-sm tracking-wide antialiased mb-4 pb-2 border-b border-slate-800/40">
                  Recent Users
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                        <th className="pb-3 px-2">Name</th>
                        <th className="pb-3 px-2">Email</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40 text-slate-300 font-medium">
                      {recentUsers.map((user) => (
                        <tr key={user.user_id} className="hover:bg-white/[0.01] transition-colors">
                          <td className="py-3 px-2 font-bold text-slate-200">{user.full_name}</td>
                          <td className="py-3 px-2 font-mono text-slate-400">{user.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* RECENT ACTIVITY LOG */}
            <div className="lg:col-span-2 aurora-glass-card rounded-[24px] p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />
              <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-800/40">
                <div>
                  <h3 className="font-bold text-slate-200 text-sm tracking-wide antialiased">
                    Live Activity Audit Trail
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">Real-time system events handled via MERN operations.</p>
                </div>
                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/10 rounded-lg text-[10px] font-black uppercase tracking-widest text-emerald-400 shadow-sm">
                  <TrendingUp className="w-3 h-3 text-emerald-400" /> Live Feed
                </span>
              </div>

              <div className="divide-y divide-slate-800/60">
                {activities.map((act, index) => (
                  <div key={index} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 group/item">
                    <div className="flex items-start gap-3.5">
                      <span className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ring-4 transition-transform duration-300 group-hover/item:scale-125 ${
                        act.type === 'user' ? 'bg-blue-400 ring-blue-500/10' :
                        act.type === 'book' ? 'bg-teal-400 ring-teal-500/10' :
                        act.type === 'rental' ? 'bg-purple-400 ring-purple-500/10' : 'bg-rose-400 ring-rose-500/10'
                      }`} />
                      <div>
                        <p className="text-sm text-slate-300 font-medium tracking-wide antialiased group-hover/item:text-slate-100 transition-colors duration-200">
                          {act.text}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-900 border border-slate-800/80 px-2.5 py-1 rounded-lg flex-shrink-0">
                      {act.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </AdminLayout>
      
    </div>
  );
}