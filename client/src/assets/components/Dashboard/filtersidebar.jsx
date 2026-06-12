import { Sliders } from 'lucide-react';
function Filtersidebar({ categories, selectedCategory, setSelectedCategory ,searchTitle, listingType, setListingType, priceRange, setPriceRange}) {
    return (
        <aside className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-sm lg:sticky lg:top-20">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-600" /> Filters Panel
              </h3>
              {(selectedCategory || searchTitle || listingType !== 'Both') && (
                <button 
                  onClick={() => { setSelectedCategory(''); setSearchTitle(''); setListingType('Both'); }}
                  className="text-[11px] font-bold text-rose-500 hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-5">
              {/* Category selector dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Category</label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-medium focus:outline-none focus:border-emerald-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                </select>
              </div>

              {/* Condition dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Condition</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-medium focus:outline-none focus:border-emerald-500">
                  <option value="">Any Condition</option>
                  <option value="like-new">Like New</option>
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Max Budget</label>
                  <span className="text-xs font-bold text-emerald-700">₹{priceRange}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="2000" 
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-slate-100 rounded-lg"
                />
              </div>

              {/* Listing Type Toggle Badge */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Listing Intent</label>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl text-center text-xs font-bold">
                  {['Buy', 'Rent', 'Both'].map((t) => (
                    <button 
                      key={t}
                      onClick={() => setListingType(t)}
                      className={`py-1.5 rounded-lg transition ${
                        listingType === t ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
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