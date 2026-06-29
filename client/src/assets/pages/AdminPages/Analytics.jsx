import { useEffect, useState } from "react";
import api from "../../../api/axios";


import AdminLayout from "../../components/Admin/AdminLayout";

function Analytics() {

  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);

  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const [activityRes, analyticsRes] = await Promise.all([
          api.get("/admin/activity"),
          api.get("/admin/analytics")
        ]);

        setActivities(activityRes.data);
        setStats(analyticsRes.data);

      } catch (error) {

        console.error(error);

      }

    };

    fetchAnalytics();

  }, []);

  if (!stats) {
    return (
      <div className="min-h-screen bg-[#080E10] flex items-center justify-center text-slate-400 font-semibold text-xs tracking-widest uppercase">
        <style>{`
          @keyframes pulse-light {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }
          .animate-loading-pulse { animation: pulse-light 1.5s infinite ease-in-out; }
        `}</style>
        <span className="animate-loading-pulse">Assembling Analytics Infrastructure...</span>
      </div>
    );
  }

  const items = [
    { label: "Total Users",     value: stats.totalUsers,     color: "#1F4D78" },
    { label: "Total Books",     value: stats.totalBooks,     color: "#D85A30" },
    { label: "Total Orders",    value: stats.totalOrders,    color: "#166A34" },
    { label: "Active Rentals",  value: stats.activeRentals,  color: "#6B21A8" },
    { label: "Pending Reports", value: stats.pendingReports, color: "#B91C1C" },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#080E10] text-slate-300 relative overflow-hidden font-sans isolation-isolate">
        {/* Injecting PaperTrail Aurora System Graphics and Micro Styles */}
        <style>{`
          @keyframes aurora-mesh-flow {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(40px, -30px) scale(1.15); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-aurora-analytics {
            animation: aurora-mesh-flow 25s infinite alternate ease-in-out;
          }
          .aurora-glass-panel {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.04);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .aurora-glass-panel:hover {
            border-color: rgba(16, 185, 129, 0.2);
            transform: translateY(-4px);
            box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6);
          }
          .aurora-glow-text-emerald {
            text-shadow: 0 0 30px rgba(16, 185, 129, 0.25);
          }
          .aurora-glow-text-cyan {
            text-shadow: 0 0 30px rgba(6, 186, 212, 0.25);
          }
        `}</style>

        {/* Ambient Background Blur Canvas Layers */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
        <div className="absolute top-[-15%] right-[-5%] w-[550px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[120px] animate-aurora-analytics pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] left-[-15%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/10 blur-[130px] animate-aurora-analytics pointer-events-none -z-10" style={{ animationDelay: '-4s' }} />

        {/* Component Alignment Framing Grid */}
        <div className="w-full mx-auto px-4 py-8" style={{ maxWidth: "900px" }}>
          
          {/* Header Copy Node Block */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800/60 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
                Analytics
              </h2>
              <p className="text-slate-400 mt-1.5 text-xs sm:text-sm font-medium">
                Real-time marketplace telemetry, volume track logs, and platform index structures.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-inner flex items-center gap-2 flex-shrink-0">
              Platform Metrics Ledger: <span className="text-emerald-400 font-black">Live</span>
            </div>
          </div>

          {/* Analytics Micro Cards Grid Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {items.map((item, idx) => (
              <div 
                key={item.label} 
                className="aurora-glass-panel rounded-[22px] p-6 flex flex-col justify-between items-center text-center relative overflow-hidden"
              >
                {/* Subtle Card Highlight Strip */}
                <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none" />

                {/* Dynamic Value Render Node */}
                <div 
                  className={`text-3xl sm:text-4xl font-black tracking-tight antialiased ${
                    idx % 2 === 0 ? 'bg-gradient-to-br from-white via-slate-200 to-slate-400' : 'bg-gradient-to-br from-emerald-400 via-teal-300 to-cyan-400'
                  } bg-clip-text text-transparent ${
                    idx % 2 === 0 ? 'aurora-glow-text-cyan' : 'aurora-glow-text-emerald'
                  }`}
                >
                  {item.value}
                </div>

                {/* Descriptive Copy Node */}
                <div className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-slate-500 mt-4 leading-relaxed max-w-full">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}

export default Analytics;