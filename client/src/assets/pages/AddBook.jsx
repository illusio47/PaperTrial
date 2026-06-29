import { useState } from "react";
import api from "../../api/axios";

export default function AddBook() {
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Computer Science",
    price: "",
    rent_price: "",
    type: "SELL",
    book_condition: "GOOD",
    description: "",
    image_url: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(
        "http://localhost:5000/api/books",
        formData
      );

      console.log(res.data);

      setMessage("✅ Book added successfully!");

      setFormData({
        title: "",
        author: "",
        category: "Computer Science",
        price: "",
        rent_price: "",
        type: "SELL",
        book_condition: "GOOD",
        description: "",
        image_url: ""
      });

    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to submit listing");
    }
  };

  return (
    <div className="min-h-screen bg-[#080E10] text-slate-100 flex flex-col relative overflow-hidden font-sans isolation-isolate">
      {/* Injecting Localized Keyframe Styles for Animated Aurora Mesh Background & Focus States */}
      <style>{`
        @keyframes aurora-shift-1 {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(60px, -40px) scale(1.2); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes aurora-shift-2 {
          0% { transform: translate(0px, 0px) scale(1.1); }
          50% { transform: translate(-50px, 70px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1.1); }
        }
        .animate-aurora-1 { animation: aurora-shift-1 20s infinite alternate ease-in-out; }
        .animate-aurora-2 { animation: aurora-shift-2 25s infinite alternate ease-in-out; }
        .aurora-glass-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
          border: 1px solid rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .input-glow-wrapper {
          position: relative;
          border-radius: 12px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
        }
        .input-glow-wrapper:focus-within {
          background: linear-gradient(90deg, #10b981, #06b6d4);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>

      {/* Premium Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#080E10_90%)] pointer-events-none"></div>

      {/* Animated Aurora Fluid Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-500/15 to-emerald-500/5 blur-[120px] animate-aurora-1"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-emerald-600/10 to-teal-500/15 blur-[140px] animate-aurora-2"></div>
      </div>

      {/* Header */}
      <div className="backdrop-blur-md bg-[#080E10]/70 border-b border-slate-800/40 relative z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-black text-white tracking-tight antialiased">
            Paper<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Trail</span>
          </h1>
        </div>
      </div>

      {/* Form Area */}
      <div className="max-w-3xl mx-auto w-full py-12 px-6 relative z-10 flex-1 flex flex-col justify-center">
        <div className="aurora-glass-card rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 sm:p-10 transition-all duration-300">
          
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight antialiased">
              Sell Your Book
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1.5 font-medium">
              List your textbook or novel across the campus exchange directory.
            </p>
          </div>

          {message && (
            <div className={`p-4 rounded-xl mb-6 text-sm font-semibold tracking-wide border antialiased ${
              message.includes("✅") 
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.05)]" 
                : "bg-rose-500/10 border-rose-500/20 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.05)]"
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Book Title */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Book Title
                </label>
                <div className="input-glow-wrapper">
                  <input
                    type="text"
                    placeholder="Enter book title"
                    className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
              </div>

              {/* Author */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Author
                </label>
                <div className="input-glow-wrapper">
                  <input
                    type="text"
                    placeholder="Author name"
                    className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Category
                </label>
                <div className="input-glow-wrapper relative">
                  <select 
                    className="w-full bg-[#0B1416] text-slate-200 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased appearance-none cursor-pointer"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option className="bg-[#0B1416]">Computer Science</option>
                    <option className="bg-[#0B1416]">Engineering</option>
                    <option className="bg-[#0B1416]">Mathematics</option>
                    <option className="bg-[#0B1416]">Novels</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Listing Type */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Listing Type
                </label>
                <div className="input-glow-wrapper relative">
                  <select 
                    className="w-full bg-[#0B1416] text-slate-200 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased appearance-none cursor-pointer"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="sale" className="bg-[#0B1416]">Sell Only</option>
                    <option value="rent" className="bg-[#0B1416]">Rent Only</option>
                    <option value="both" className="bg-[#0B1416]">Sell & Rent</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Price */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Price (₹)
                </label>
                <div className="input-glow-wrapper">
                  <input
                    type="number"
                    placeholder="250"
                    className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>

              {/* Rent Price */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Rent Price (₹ / day)
                </label>
                <div className="input-glow-wrapper">
                  <input
                    type="number"
                    placeholder="20"
                    className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased"
                    value={formData.rent_price}
                    onChange={(e) => setFormData({ ...formData, rent_price: e.target.value })}
                  />
                </div>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Condition
                </label>
                <div className="input-glow-wrapper relative">
                  <select 
                    className="w-full bg-[#0B1416] text-slate-200 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased appearance-none cursor-pointer"
                    value={formData.book_condition}
                    onChange={(e) => setFormData({ ...formData, book_condition: e.target.value })}
                  >
                    <option className="bg-[#0B1416]">New</option>
                    <option className="bg-[#0B1416]">Good</option>
                    <option className="bg-[#0B1416]">Fair</option>
                    <option className="bg-[#0B1416]">Poor</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Description
              </label>
              <div className="input-glow-wrapper">
                <textarea
                  rows="4"
                  placeholder="Describe your book..."
                  className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Image URL
              </label>
              <div className="input-glow-wrapper">
                <input
                  type="text"
                  placeholder="Paste image link"
                  className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] px-4 py-3.5 focus:outline-none text-sm font-medium antialiased"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                className="w-full bg-transparent hover:bg-white/5 border border-slate-800 text-slate-400 hover:text-slate-200 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 active:scale-[0.99]"
              >
                Cancel
              </button>

              <div className="w-full relative group/btn">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
                <button
                  type="submit"
                  className="w-full relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-lg active:scale-[0.99]"
                >
                  Publish Listing
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}