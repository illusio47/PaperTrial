import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function Marketplacegrid({ bookListings, selectedCategory, searchTitle, priceRange, listingType }) {
    console.log(bookListings);
    
    return (
        <div className="lg:col-span-3 isolation-isolate">
            {/* Embedded styles for localized high-fidelity hardware-accelerated interactions */}
            <style>{`
                @keyframes aurora-subtle-pulse {
                    0%, 100% { transform: scale(1); opacity: 0.8; }
                    50% { transform: scale(1.03); opacity: 1; }
                }
                .aurora-market-card {
                    background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.04);
                    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .aurora-market-card:hover {
                    transform: translateY(-6px);
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    border-color: rgba(16, 185, 129, 0.25);
                    box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -5px rgba(16, 185, 129, 0.1);
                }
                .heart-animate-trigger:hover svg {
                    animation: aurora-subtle-pulse 0.6s ease-in-out infinite;
                    fill: #f43f5e;
                    stroke: #f43f5e;
                }
            `}</style>

            {/* Header Control Segment */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-800/40 mb-8 gap-4">
                <div>
                    <h3 className="font-black text-xl sm:text-2xl text-slate-100 tracking-tight antialiased">Active Marketplace Listings</h3>
                    <p className="text-xs text-slate-500 font-semibold mt-1">Showing live peer listings across campus networks.</p>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Sort by</span>
                    <div className="relative rounded-xl p-[1px] bg-slate-800 focus-within:bg-gradient-to-r focus-within:from-emerald-500 focus-within:to-cyan-500 transition-all duration-300">
                        <select className="bg-[#0B1416] text-slate-300 rounded-[11px] px-3 py-2 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8">
                            <option>Recent Additions</option>
                            <option>Price: Low to High</option>
                            <option>Rating Scores</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Loops Framework */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {bookListings
                    .filter(b =>
                        !searchTitle ||
                        b.title.toLowerCase().includes(searchTitle.toLowerCase()) ||
                        b.author_name.toLowerCase().includes(searchTitle.toLowerCase())
                    )
                    .filter(b => Number(b.selling_price || 0) <= priceRange)
                    .map((book) => (
                        <div key={book.listing_id || book.book_id} className="aurora-market-card rounded-[24px] overflow-hidden flex flex-col group relative">
                            {/* Inner Decorative Background Spot */}
                            <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-emerald-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            {/* Media Node Layout */}
                            <div className="relative aspect-[4/5] bg-slate-950 overflow-hidden border-b border-slate-900/50">
                                <img src="https://placehold.co/400x500?text=PaperTrail" alt={book.title} className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.95]" />
                                
                                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                                    <span className="bg-gradient-to-r from-emerald-600/90 to-teal-600/90 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border border-white/5 shadow-sm backdrop-blur-md">
                                        {book.category}
                                    </span>
                                    <span className="bg-slate-950/75 backdrop-blur-md text-slate-300 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-white/5">
                                        {book.condition_type}
                                    </span>
                                </div>
                                
                                <button className="absolute top-3 right-3 p-2.5 bg-slate-900/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-rose-500 border border-slate-800/40 shadow-sm transition-all duration-300 transform active:scale-90 heart-animate-trigger">
                                    <Heart className="w-4 h-4 transition-colors duration-300" />
                                </button>
                            </div>

                            {/* Metadata Content Context */}
                            <div className="p-5 flex-1 flex flex-col relative z-10">
                                <div className="mb-4">
                                    <h4 className="font-bold text-slate-200 text-base leading-snug line-clamp-1 group-hover:text-emerald-400 transition-colors duration-300" title={book.title}>
                                        {book.title}
                                    </h4>
                                    <p className="text-xs text-slate-500 font-semibold mt-1">by <span className="text-slate-400">{book.author_name}</span></p>
                                </div>

                                {/* Seller & Rating Nodes */}
                                <div className="text-xs bg-[#0A1214] p-2.5 rounded-xl mb-5 border border-slate-900 shadow-inner">
                                    <span className="text-slate-500 font-bold tracking-wide uppercase text-[10px]">
                                        Status:
                                        <strong className="text-emerald-400 ml-1.5 font-black uppercase">
                                            {book.status}
                                        </strong>
                                    </span>
                                </div>

                                {/* Pricing Structures Row */}
                                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-900 text-center mb-5 mt-auto">
                                    <div className="bg-emerald-500/[0.03] p-2.5 rounded-xl border border-emerald-500/10 shadow-sm">
                                        <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-widest mb-0.5">Buy Price</span>
                                        <span className="text-base font-black text-slate-200">₹{book.selling_price}</span>
                                    </div>
                                    <div className="bg-cyan-500/[0.03] p-2.5 rounded-xl border border-cyan-500/10 shadow-sm">
                                        <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-widest mb-0.5">Rent / Day</span>
                                        <span className="text-base font-black text-slate-200">₹{book.rent_price_per_day}</span>
                                    </div>
                                </div>

                                {/* Operations Links Buttons Matrix */}
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold py-3 rounded-xl transition-all duration-300 shadow-sm active:scale-95">
                                        Buy Now
                                    </button>
                                    <button className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold py-3 rounded-xl transition-all duration-300 shadow-md shadow-emerald-950/40 active:scale-95">
                                        Rent Now
                                    </button>
                                </div>
                                
                                <Link to={`/book/${book.book_id}`} className="text-[11px] font-bold text-slate-500 hover:text-emerald-400 text-center mt-4 block transition-colors duration-200 underline underline-offset-4 decoration-slate-800">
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