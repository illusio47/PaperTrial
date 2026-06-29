import { useEffect, useState } from "react";
import api from "../../../api/axios";


import AdminLayout from "../../components/Admin/AdminLayout";

function ManageReports() {
  


  const [reports, setReports] = useState([]);

const fetchReports = async () => {
  try {
    const res = await api.get("/admin/reports");
    setReports(res.data);
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => { fetchReports(); }, []);

const action = async (id, type) => {
  try {
    await api.put(`/admin/reports/${id}/${type}`);
    fetchReports();
  } catch (error) {
    console.error(error);
  }
};
  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#080E10] text-slate-300 relative overflow-hidden font-sans isolation-isolate">
        {/* Injecting PaperTrail Aurora System Graphics and Micro Styles */}
        <style>{`
          @keyframes aurora-mesh-flow {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(40px, -40px) scale(1.15); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-aurora-reports {
            animation: aurora-mesh-flow 25s infinite alternate ease-in-out;
          }
          .aurora-glass-table-panel {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.04);
          }
        `}</style>

        {/* Ambient Background Blur Canvas Layers */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[120px] animate-aurora-reports pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/10 blur-[140px] animate-aurora-reports pointer-events-none -z-10" style={{ animationDelay: '-5s' }} />

        {/* Component Alignment Framing Grid */}
        <div className="w-full mx-auto px-4 py-8" style={{ maxWidth: "1000px" }}>
          
          {/* Header Copy Node Block */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800/60 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
                Manage Reports
              </h2>
              <p className="text-slate-400 mt-1.5 text-xs sm:text-sm font-medium">
                Ecosystem ticketing logs and platform listings compliance monitoring panel.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-inner flex items-center gap-2 flex-shrink-0">
              Open Tickets: <span className="text-rose-400 font-black">{reports.length} Pending</span>
            </div>
          </div>

          {/* Core Conditional Conditional Evaluation Blocks */}
          {reports.length === 0 ? (
            <div className="aurora-glass-table-panel rounded-[24px] p-12 text-center border border-slate-800/40 shadow-xl">
              <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4 text-slate-500 shadow-inner">
                ✓
              </div>
              <p className="text-slate-500 font-semibold text-sm tracking-wide">No pending tickets or reported listings.</p>
            </div>
          ) : (
            /* High-Fidelity Responsive Table Frame Container */
            <div className="aurora-glass-table-panel rounded-[24px] shadow-[0_24px_50px_rgba(0,0,0,0.4)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-slate-950/60 border-b border-slate-800/80 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                      {["#", "Reported By", "Book", "Reason", "Date", "Actions"].map(h => (
                        <th key={h} className="p-4 font-black tracking-widest">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 font-medium text-slate-300">
                    {reports.map(r => (
                      <tr key={r.report_id} className="hover:bg-white/[0.01] transition-colors duration-200 group">
                        
                        {/* ID Token */}
                        <td className="p-4 font-mono text-slate-500 font-bold tracking-wide">
                          {r.report_id}
                        </td>

                        {/* Submitter Info */}
                        <td className="p-4 font-bold text-slate-200 group-hover:text-emerald-400 transition-colors duration-200">
                          {r.reported_by_name}
                        </td>

                        {/* Title Info */}
                        <td className="p-4 font-semibold text-slate-300 max-w-[160px] truncate" title={r.book_title}>
                          {r.book_title || "—"}
                        </td>

                        {/* Reason / Details metadata */}
                        <td className="p-4">
                          <span className="bg-rose-500/10 border border-rose-500/10 text-rose-400 text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-sm">
                            {r.reason}
                          </span>
                        </td>

                        {/* Date Invoiced */}
                        <td className="p-4 text-slate-500 uppercase tracking-wider text-[11px] font-bold">
                          {new Date(r.created_at).toLocaleDateString()}
                        </td>

                        {/* Action Command Matrix triggers */}
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => action(r.report_id, "resolve")}
                              className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white px-3.5 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-widest shadow-md shadow-emerald-950/40 transition-all duration-300 active:scale-95"
                            >
                              Resolve
                            </button>
                            <button 
                              onClick={() => action(r.report_id, "dismiss")}
                              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 px-3.5 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all duration-200 active:scale-95 shadow-sm"
                            >
                              Dismiss
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default ManageReports;