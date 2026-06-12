
import { Star ,Heart} from 'lucide-react';
function BookCard({ book }) {
  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {book.map((book) => (
          <div
  key={book.id}
  className="bg-white rounded-2xl overflow-hidden border border-slate-100 flex flex-col
  transition-all duration-500 ease-out
  hover:scale-105 hover:shadow-2xl hover:border-blue-200 hover:-translate-y-2"
>
              {/* Image and Badge */}
              <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden  ">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover object-center " 
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold shadow-sm text-white ${
                    book.type === 'Buy' ? 'bg-emerald-600' : 'bg-blue-600'
                  }`}>
                    For {book.type} 
                  </span>
                  <span className="bg-slate-900/80 backdrop-blur-md text-white px-2 py-0.5 rounded-md text-[11px] font-medium">
                    {book.condition} 
                  </span>
                </div>
                <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-xl text-slate-600 hover:text-rose-500 hover:bg-white transition shadow-sm">
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              {/* Card Meta Content [cite: 12] */}
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">Computer Science</p>
                <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-emerald-700 transition" title={book.title}>
                  {book.title}
                </h3>
                <p className="text-sm text-slate-400 mt-0.5 mb-2">by {book.author}</p>
                
                {/* Rating system placeholder [cite: 23] */}
                <div className="flex items-center gap-1 mb-4 text-amber-500 text-sm font-medium mt-auto">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>{book.rating}</span>
                  <span className="text-slate-300 text-xs">(12 reviews) </span>
                </div>

                <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Price </span>
                    <span className="text-xl font-extrabold text-slate-900">₹{book.price}</span>
                    {book.type === 'Rent' && <span className="text-xs text-slate-500">/mo </span>}
                  </div>
                  <button className="bg-slate-900 hover:bg-emerald-700 text-white font-medium text-xs px-3.5 py-2 rounded-xl transition shadow-sm">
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