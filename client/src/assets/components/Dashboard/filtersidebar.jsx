import { Sliders } from 'lucide-react';

function Filtersidebar({ categories, selectedCategory, setSelectedCategory, searchTitle, listingType, setListingType, priceRange, setPriceRange }) {
  return (
    <aside className="relative bg-[#0F171A]/70 backdrop-blur-xl rounded-[24px] border border-slate-800/40 p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] lg:sticky lg:top-24 group transition-all duration-300 hover:border-slate-700/40 isolation-isolate">
      {/* Embedded PaperTrail Aurora Design System styles */}
      <style>{`
        .aurora-range-thumb::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #10b981;
          border: 2px solid #ffffff;
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
          cursor: pointer;
          transition: transform 0.2s;
        }
        .aurora-range-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
      `}</style>

      {/* Header Framework Block */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-6">
        <h3 className="font-bold text-slate-200 text-xs uppercase tracking-widest flex items-center gap-2 antialiased">
          <Sliders className="w-4 h-4 text-emerald-400" /> Filters Panel
        </h3>
        {(selectedCategory || searchTitle || listingType !== 'Both') && (
          <button 
            onClick={() => { setSelectedCategory(''); setSearchTitle(''); setListingType('Both'); }}
            className="text-[11px] font-bold text-rose-400 hover:text-rose-300 transition-colors duration-200 underline underline-offset-2 decoration-rose-500/20"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category selector dropdown */}
        <div className="group/field">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">Category</label>
          <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-[#0B1416] text-slate-200 rounded-[11px] p-3 text-xs font-semibold focus:outline-none cursor-pointer appearance-none"
            >
              <option value="" className="bg-[#0B1416]">All Categories</option>
              {categories.map((c, i) => <option key={i} value={c.name} className="bg-[#0B1416]">{c.name}</option>)}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        {/* Condition dropdown */}
        <div className="group/field">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">Condition</label>
          <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
            <select className="w-full bg-[#0B1416] text-slate-200 rounded-[11px] p-3 text-xs font-semibold focus:outline-none cursor-pointer appearance-none">
              <option value="" className="bg-[#0B1416]">Any Condition</option>
              <option value="like-new" className="bg-[#0B1416]">Like New</option>
              <option value="excellent" className="bg-[#0B1416]">Excellent</option>
              <option value="good" className="bg-[#0B1416]">Good</option>
              <option value="fair" className="bg-[#0B1416]">Fair</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        {/* Price Range Slider */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Max Budget</label>
            <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">₹{priceRange}</span>
          </div>
          <div className="relative pt-1 flex items-center">
            <input 
              type="range" 
              min="100" 
              max="2000" 
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="aurora-range-thumb w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none outline-none"
            />
          </div>
        </div>

        {/* Listing Type Toggle Badge */}
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Listing Intent</label>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-900 border border-slate-800 p-1.5 rounded-xl text-center text-xs font-bold shadow-inner">
            {['Buy', 'Rent', 'Both'].map((t) => (
              <button 
                key={t}
                onClick={() => setListingType(t)}
                className={`py-2 rounded-lg transition-all duration-300 text-[11px] font-bold tracking-wide uppercase ${
                  listingType === t 
                    ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-md shadow-emerald-950/50' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Filtersidebar;