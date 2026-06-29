import { Star, Heart } from 'lucide-react';

function BookCard({ book }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-1">
      {/* Dynamic inline styles for smooth hardware-accelerated performance */}
      <style>{`
        @keyframes subtle-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.9; }
        }
        .animate-heart-hover:hover svg {
          animation: subtle-pulse 0.6s ease-in-out infinite;
          fill: #f43f5e;
          stroke: #f43f5e;
        }
      `}</style>

      {book.map((book) => (
        <div
          key={book.id}
          className="group relative bg-white dark:bg-slate-900 rounded-[24px] overflow-hidden flex flex-col w-full border border-slate-200/60 dark:border-slate-800/60 shadow-[0_4px_30px_rgba(0,0,0,0.02)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-emerald-500/30"
        >
          {/* Accent Glow Layer */}
          <div className="absolute inset-0 rounded-[24px] bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Premium Image Container */}
          <div className="relative aspect-[4/5] w-full bg-slate-50 dark:bg-slate-950 overflow-hidden border-b border-slate-100 dark:border-slate-900">
            <img 
              src={book.image} 
              alt={book.title} 
              className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.98]"
            />
            
            {/* Top Overlay Actions & Badges */}
            <div className="absolute inset-x-3 top-3 flex items-start justify-between pointer-events-none">
              <div className="flex flex-col gap-1.5 items-start">
                {/* Type Badge */}
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm text-white backdrop-blur-md border border-white/10 ${
                  book.type === 'Buy' ? 'bg-emerald-600/90' : 'bg-blue-600/90'
                }`}>
                  For {book.type} 
                </span>
                {/* Condition Pill */}
                <span className="bg-slate-950/75 backdrop-blur-md text-slate-200 px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide border border-white/5 uppercase">
                  {book.condition} 
                </span>
              </div>
              
              {/* Wishlist Button */}
              <button className="pointer-events-auto p-2.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full text-slate-500 hover:text-rose-500 border border-slate-200/40 dark:border-slate-800/50 shadow-sm transition-all duration-300 transform active:scale-90 animate-heart-hover">
                <Heart className="w-4 h-4 transition-colors duration-300" />
              </button>
            </div>

            {/* Subtle Gradient Shadow Base inside Image */}
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-950/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Premium Content Body */}
          <div className="p-5 flex-1 flex flex-col relative z-10">
            {/* Category */}
            <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1.5">
              Computer Science
            </p>
            
            {/* Title */}
            <h3 
              className="font-bold text-slate-800 dark:text-slate-100 text-base leading-snug line-clamp-1 transition-colors duration-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" 
              title={book.title}
            >
              {book.title}
            </h3>
            
            {/* Author */}
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 mb-3 font-medium">
              by <span className="text-slate-500 dark:text-slate-400 transition-colors group-hover:text-slate-600">{book.author}</span>
            </p>
            
            {/* Rating Metric Section */}
            <div className="flex items-center gap-1.5 mb-5 text-sm font-semibold text-slate-700 dark:text-slate-300 mt-auto">
              <div className="flex items-center gap-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-lg text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{book.rating}</span>
              </div>
              <span className="text-slate-400 dark:text-slate-600 text-xs font-normal">(12 reviews)</span>
            </div>

            {/* Pricing and Action Footer Row */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 block mb-0.5">
                  Price
                </span>
                <div className="flex items-baseline gap-0.5">
                  <span className="text-xl font-black text-slate-950 dark:text-white tracking-tight">
                    ₹{book.price}
                  </span>
                  {book.type === 'Rent' && (
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      /mo
                    </span>
                  )}
                </div>
              </div>

              {/* View Details CTA Button */}
              <button className="relative overflow-hidden bg-slate-950 dark:bg-slate-100 hover:bg-emerald-600 dark:hover:bg-emerald-500 text-white dark:text-slate-950 hover:text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.05)] active:scale-95 group-hover:shadow-md">
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookCard;