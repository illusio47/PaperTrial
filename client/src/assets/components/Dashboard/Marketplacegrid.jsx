import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
function Marketplacegrid({ bookListings, selectedCategory, searchTitle, priceRange, listingType }) {
    return (
            <div className="lg:col-span-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200/60 mb-6 gap-3">
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 tracking-tight">Active Marketplace Listings</h3>
                <p className="text-xs text-slate-400 mt-0.5">Showing live peer listings across campus networks[cite: 1].</p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Sort by</span>
                <select className="bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none">
                  <option>Recent Additions</option>
                  <option>Price: Low to High</option>
                  <option>Rating Scores</option>
                </select>
              </div>
            </div>

            {/* Grid Loops */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {bookListings
                .filter(b => !selectedCategory || b.category === selectedCategory)
                .filter(b => !searchTitle || b.title.toLowerCase().includes(searchTitle.toLowerCase()) || b.author.toLowerCase().includes(searchTitle.toLowerCase()))
                .filter(b => b.price <= priceRange)
                .map((book) => (
                  <div key={book.id} className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
                    
                    {/* Media Node */}
                    <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
                      <img src={book.image} alt={book.title} className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500" />
                      <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                        <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-sm">
                          {book.category}
                        </span>
                        <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                          {book.condition}
                        </span>
                      </div>
                      <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-xl text-slate-500 hover:text-rose-500 hover:bg-white transition shadow-sm">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Metadata Content */}
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="mb-3">
                        <h4 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-emerald-700 transition" title={book.title}>
                          {book.title}
                        </h4>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">by {book.author}</p>
                      </div>

                      {/* Seller & Rating Nodes */}
                      <div className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-xl mb-4 border border-slate-100">
                        <span className="text-slate-500 font-medium">Seller: <strong className="text-slate-700 font-bold">{book.seller}</strong></span>
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {Array.from({ length: book.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                        </div>
                      </div>

                      {/* Pricing Structures */}
                      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 text-center mb-4 mt-auto">
                        <div className="bg-emerald-50/50 p-2 rounded-xl border border-emerald-100/40">
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Buy Price</span>
                          <span className="text-base font-black text-slate-900">₹{book.price}</span>
                        </div>
                        <div className="bg-teal-50/50 p-2 rounded-xl border border-teal-100/40">
                          <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Rent / Day</span>
                          <span className="text-base font-black text-slate-900">₹{book.rentPrice}</span>
                        </div>
                      </div>

                      {/* Operations Links */}
                      <div className="grid grid-cols-2 gap-2">
                        <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl transition shadow-sm">
                          Buy Now
                        </button>
                        <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 rounded-xl transition shadow-sm">
                          Rent Now
                        </button>
                      </div>
                      <Link to="/book/1" className="text-[11px] font-bold text-slate-400 hover:text-emerald-600 text-center mt-3 block transition underline underline-offset-2">
                        View Full History & Specifications
                      </Link>
                    </div>

                  </div>
              ))}
            </div>
          </div>

        
        );
}
export default Marketplacegrid;    