import { RefreshCw, Search } from 'lucide-react';
function Hero() {
    return (
              <section className="relative bg-gradient-to-br from-teal-700 via-teal-800 to-emerald-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-500/20 text-teal-200 border border-teal-500/30 mb-4 backdrop-blur-sm">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Promoting Sustainable Reading 
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Your Track to Affordable Reading: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
              Buy, Sell & Rent Used Books 
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-teal-100 mb-8">
            Join the PaperTrail community. Turn your bookshelves into cash, rent textbooks for a fraction of the cost, and reduce waste.
          </p>

          {/* SearchBar Component Placeholder Area [cite: 20] */}
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-2 items-center">
            <div className="flex items-center flex-1 w-full px-3 gap-2">
              <Search className="text-slate-400 w-5 h-5 flex-shrink-0" />
              <input 
                type="text" 
                placeholder="Search by title, author, category or ISBN... " 
                className="w-full py-2 text-slate-800 focus:outline-none bg-transparent"
                //value={searchQuery}
               // onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-3 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-md">
              <span>Find Books</span>
            </button>
          </div>
        </div>
      </section>

    );
}
 export default Hero;