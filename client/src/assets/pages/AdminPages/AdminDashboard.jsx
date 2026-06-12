import React from 'react';
import { Link } from "react-router-dom";
import { 
  Users, 
  BookOpen, 
  ShoppingBag, 
  Calendar, 
  AlertTriangle, 
  IndianRupee, 
  ArrowLeft, 
  ChevronRight, 
  TrendingUp, 
  ShieldAlert, 
  PlusCircle, 
  BarChart3 
} from 'lucide-react';

export default function AdminDashboard() {
  // Stat cards with modern icons mirroring the backend business logic modules
  const stats = [
    { title: "Total Users", value: "1,248", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Books Listed", value: "3,567", icon: BookOpen, color: "text-teal-600", bg: "bg-teal-50" },
    { title: "Orders", value: "892", icon: ShoppingBag, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "Active Rentals", value: "156", icon: Calendar, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Pending Reports", value: "12", icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50" },
    { title: "Revenue", value: "₹1.2L", icon: IndianRupee, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  // Map activities to specific contextual badges/icons
  const activities = [
    { text: "New user registered on platform", time: "2 mins ago", type: "user" },
    { text: "New book listed for sale ('The Alchemist')", time: "15 mins ago", type: "book" },
    { text: "Book rented successfully (1-month term)", time: "1 hour ago", type: "rental" },
    { text: "Report submitted for review (Incomplete description)", time: "3 hours ago", type: "report" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">

      {/* NAVBAR */}
      <nav className="bg-slate-900 text-white shadow-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500 text-slate-950 p-2 rounded-xl font-black text-sm tracking-wider">
              PT
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              PaperTrail <span className="text-emerald-400 font-medium text-sm ml-1 px-2 py-0.5 bg-emerald-500/10 rounded-md border border-emerald-500/20">Admin Panel</span>
            </h1>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition border border-slate-700/60 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* HEADING ZONE */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Dashboard Overview
            </h2>
            <p className="text-slate-500 mt-1 text-sm sm:text-base">
              System monitoring, content verification, and platform metrics.
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-400 bg-white border border-slate-200/80 px-3 py-2 rounded-xl self-start sm:self-center shadow-sm">
            System Status: <span className="text-emerald-600 font-bold animate-pulse">● Operational</span>
          </div>
        </div>

        {/* 1. METRICS/STATS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {stats.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 flex items-center justify-between hover:shadow-md transition duration-200 group"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {item.title}
                  </p>
                  <h3 className="text-3xl font-black text-slate-900 mt-1 group-hover:text-emerald-700 transition">
                    {item.value}
                  </h3>
                </div>
                <div className={`${item.bg} ${item.color} p-3.5 rounded-xl transition duration-300 group-hover:scale-105`}>
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. ACTIONS AND ACTIVITIES SPLIT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* QUICK ACTIONS SECTION */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 flex flex-col">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                Quick Navigation
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Direct routing controls for moderation modules.</p>
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-between">
              <Link 
                to="/admin/users" 
                className="w-full flex items-center justify-between bg-slate-50 hover:bg-teal-50 border border-slate-200/60 hover:border-teal-200 text-slate-700 hover:text-teal-800 p-3.5 rounded-xl transition group text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-slate-400 group-hover:text-teal-600" />
                  <span>Manage Users</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 transition" />
              </Link>

              <Link 
                to="/admin/listings" 
                className="w-full flex items-center justify-between bg-slate-50 hover:bg-emerald-50 border border-slate-200/60 hover:border-emerald-200 text-slate-700 hover:text-emerald-800 p-3.5 rounded-xl transition group text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                  <span>Manage Listings[cite: 1]</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 transition" />
              </Link>

              <Link 
                to="/admin/reports" 
                className="w-full flex items-center justify-between bg-slate-50 hover:bg-rose-50 border border-slate-200/60 hover:border-rose-200 text-slate-700 hover:text-rose-800 p-3.5 rounded-xl transition group text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <ShieldAlert className="w-4 h-4 text-slate-400 group-hover:text-rose-600" />
                  <span>View Reports[cite: 1]</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 transition" />
              </Link>

              <Link 
                to="/admin/analytics" 
                className="w-full flex items-center justify-between bg-slate-50 hover:bg-purple-50 border border-slate-200/60 hover:border-purple-200 text-slate-700 hover:text-purple-800 p-3.5 rounded-xl transition group text-sm font-medium"
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-4 h-4 text-slate-400 group-hover:text-purple-600" />
                  <span>Platform Analytics[cite: 1]</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-0.5 transition" />
              </Link>
            </div>
          </div>

          {/* RECENT ACTIVITY LOG */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Live Activity Audit Trail
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Real-time system events handled via MERN operations[cite: 1].</p>
              </div>
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-semibold text-slate-500">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Live Feed
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {activities.map((act, index) => (
                <div key={index} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4 group">
                  <div className="flex items-start gap-3">
                    <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      act.type === 'user' ? 'bg-blue-500' :
                      act.type === 'book' ? 'bg-teal-500' :
                      act.type === 'rental' ? 'bg-purple-500' : 'bg-rose-500'
                    }`} />
                    <div>
                      <p className="text-sm text-slate-700 font-medium group-hover:text-slate-900 transition">
                        {act.text}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                    {act.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}