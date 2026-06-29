import { useEffect, useState } from "react";
import api from "../../../api/axios";


import AdminLayout from "../../components/Admin/AdminLayout";

function ManageUsers() {
  
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
  try {
    const res = await api.get("/admin/users");
    setUsers(res.data);
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => { fetchUsers(); }, []);

  // const suspend = async (id) => {
  //   await api.put(`/admin/users/${id}/suspend`);
  //   fetchUsers();
  // };

  // const remove = async (id) => {
  //   if (!window.confirm("Delete this user permanently?")) return;
  //   await api.delete(`/admin/users/${id}`);
  //   fetchUsers();
  // };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#080E10] text-slate-300 relative overflow-hidden font-sans isolation-isolate">
        {/* Injecting Localized Keyframe Styles for Animated Aurora Background Grid */}
        <style>{`
          @keyframes aurora-slow-shift {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(40px, -30px) scale(1.15); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-aurora-users {
            animation: aurora-slow-shift 25s infinite alternate ease-in-out;
          }
          .aurora-glass-container {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.04);
          }
        `}</style>

        {/* Premium Core Canvas Grids & Fluid Shapes */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[120px] animate-aurora-users pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/10 blur-[140px] animate-aurora-users pointer-events-none -z-10" style={{ animationDelay: '-5s' }} />

        {/* Form Container Context Wrapper */}
        <div className="w-full mx-auto px-4 py-8" style={{ maxWidth: "1000px" }}>
          
          {/* Header Node Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800/60 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
                Manage Users
              </h2>
              <p className="text-slate-400 mt-1 text-xs sm:text-sm font-medium">
                Admin database interface for monitoring directory profiles and credentials.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-inner flex items-center gap-2">
              Records Count: <span className="text-emerald-400 font-black">{users.length} Enrolled</span>
            </div>
          </div>

          {/* High-Fidelity Responsive Table Canvas Container */}
          <div className="aurora-glass-container rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800/80 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    {["ID", "Name", "Email", "Role", "Status", "Actions"].map(h => (
                      <th key={h} className="p-4 font-black">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 font-medium text-slate-300">
                  {users.map(u => (
                    <tr key={u.user_id} className="hover:bg-white/[0.01] transition-colors duration-200 group">
                      
                      {/* ID Cell */}
                      <td className="p-4 font-mono text-slate-500 font-bold tracking-wide">
                        {u.user_id}
                      </td>

                      {/* Name Cell */}
                      <td className="p-4 font-bold text-slate-200 group-hover:text-emerald-400 transition-colors duration-200">
                        {u.full_name}
                      </td>

                      {/* Email Cell */}
                      <td className="p-4 font-mono text-slate-400 antialiased">
                        {u.email}
                      </td>

                      {/* Created At Placement (Preserved under column header indexing constraint) */}
                      <td className="p-4 text-slate-500 uppercase tracking-wider text-[11px] font-bold">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>

                      {/* Empty Placeholder Column Placements to precisely accommodate original header indices array loop mapping */}
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest">
                          Active
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex gap-2">
                          <button className="bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all active:scale-95 text-slate-400 hover:text-slate-200">
                            View
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}

                  {users.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-slate-500 font-semibold text-sm tracking-wide">
                        No platform accounts currently populated in database directory.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}

export default ManageUsers;