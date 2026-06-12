function Categories({ categories }) {
  return (
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 text-center sm:text-left">
            Popular Categories 
          </h3>
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {categories.map((category, index) => (
              <button 
                key={index} 
                className="bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-700 font-medium px-4 py-2 rounded-xl text-sm transition border border-slate-200/60 hover:border-teal-200"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
  );
}

export default Categories;