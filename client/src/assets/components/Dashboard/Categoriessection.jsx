function Categoriessection({ categories, selectedCategory, setSelectedCategory }) {
    return (
       <section className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Explore Collections</h3>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5 cursor-pointer hover:underline">View All</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <div key={i} onClick={() => setSelectedCategory(cat.name)} className={`p-4 rounded-2xl border transition cursor-pointer text-center group ${
                selectedCategory === cat.name 
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm' 
                  : 'bg-white border-slate-200/60 hover:bg-slate-50 text-slate-700'
              }`}>
                <div className="w-10 h-10 bg-slate-50 group-hover:bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2 transition text-slate-500 group-hover:text-emerald-700 font-bold text-sm">
                  {cat.name.charAt(0)}
                </div>
                <h4 className="font-bold text-xs tracking-tight">{cat.name}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">{cat.count}</p>
              </div>
            ))}
          </div>
        </section>
    );  
}
export default Categoriessection;