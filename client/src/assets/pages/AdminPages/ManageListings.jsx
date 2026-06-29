import { useEffect, useState } from "react";
import api from "../../../api/axios";


import AdminLayout from "../../components/Admin/AdminLayout";

function ManageListings() {
 
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
  try {
    const res = await api.get("/admin/listings");
    setBooks(res.data);
  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => { fetchBooks(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Remove this listing?")) return;
    await api.delete(`/admin/listings/${id}`);
    fetchBooks();
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#080E10] text-slate-300 relative overflow-hidden font-sans isolation-isolate">
        {/* Injecting PaperTrail Aurora System Graphics and Micro Styles */}
        <style>{`
          @keyframes aurora-mesh-flow {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(50px, -30px) scale(1.18); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-aurora-listings {
            animation: aurora-mesh-flow 22s infinite alternate ease-in-out;
          }
          .aurora-glass-table-container {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.04);
          }
        `}</style>

        {/* Ambient Background Blur Canvas Layers */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
        <div className="absolute top-[-15%] right-[-5%] w-[550px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 blur-[120px] animate-aurora-listings pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] left-[-15%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/10 blur-[130px] animate-aurora-listings pointer-events-none -z-10" style={{ animationDelay: '-4s' }} />

        {/* Component Alignment Framing Grid */}
        <div className="w-full mx-auto px-4 py-8" style={{ maxWidth: "1000px" }}>
          
          {/* Header Copy Node Block */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-800/60 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
                Manage Listings
              </h2>
              <p className="text-slate-400 mt-1.5 text-xs sm:text-sm font-medium">
                Administrative oversight panel for platform database books, inventory, and listings moderation.
              </p>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-inner flex items-center gap-2 flex-shrink-0">
              Active Catalogs: <span className="text-emerald-400 font-black">{books.length} Live</span>
            </div>
          </div>

          {/* High-Fidelity Responsive Table Frame Container */}
          <div className="aurora-glass-table-container rounded-[24px] shadow-[0_24px_50px_rgba(0,0,0,0.4)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-slate-950/60 border-b border-slate-800/80 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    {["ID", "Title", "Author", "Seller", "Price", "Status", "Action"].map(h => (
                      <th key={h} className="p-4 font-black tracking-widest">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 font-medium text-slate-300">
                  {books.map(b => (
                    <tr key={b.listing_id} className="hover:bg-white/[0.01] transition-colors duration-200 group">
                      
                      {/* ID Block */}
                      <td className="p-4 font-mono text-slate-500 font-bold tracking-wide">
                        {b.listing_id}
                      </td>

                      {/* Title Block */}
                      <td className="p-4 font-bold text-slate-200 group-hover:text-emerald-400 transition-colors duration-200 max-w-[180px] truncate" title={b.title}>
                        {b.title}
                      </td>

                      {/* Author Block */}
                      <td className="p-4 text-slate-400 font-semibold max-w-[140px] truncate" title={b.author_name}>
                        {b.author_name}
                      </td>

                      {/* Seller Block */}
                      <td className="p-4 text-slate-400 font-semibold max-w-[120px] truncate" title={b.seller_name}>
                        {b.seller_name}
                      </td>

                      {/* Price Block */}
                      <td className="p-4 font-black text-slate-100 antialiased text-sm">
                        ₹{b.selling_price}
                      </td>

                      {/* Status Badges Mapping Framework */}
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest border backdrop-blur-md ${
                          b.status?.toUpperCase() === 'ACTIVE' || b.status?.toUpperCase() === 'LIVE'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}>
                          {b.status || "Active"}
                        </span>
                      </td>

                      {/* Action Operation Nodes */}
                      <td className="p-4">
                        <button 
                          onClick={() => remove(b.listing_id)}
                          className="bg-transparent hover:bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:border-rose-500/40 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-200 active:scale-95 shadow-sm"
                        >
                          Remove
                        </button>
                      </td>

                    </tr>
                  ))}

                  {books.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-12 text-center text-slate-500 font-semibold text-sm tracking-wide">
                        No marketplace database listings currently retrieved for server rendering indices.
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

export default ManageListings;