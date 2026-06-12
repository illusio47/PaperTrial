import { Link } from 'react-router-dom';
import { BookOpen, Search, User, ShoppingBag, Calendar, Heart } from 'lucide-react';

function Dashboardnavbar({searchTitle, setSearchTitle}) {
    return (
      <nav className="bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="bg-emerald-600 text-white p-2 rounded-xl group-hover:bg-emerald-500 transition shadow-sm">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight hidden sm:inline">
                Paper<span className="text-emerald-600">Trail</span>
              </span>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search marketplace for titles, authors, or subjects..."
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              />
            </div>

            {/* Nav & Profile Icons */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <Link to="/my-orders" className="p-2 text-slate-500 hover:text-emerald-600 rounded-xl hover:bg-slate-50 transition hidden md:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                <ShoppingBag className="w-4 h-4" /> Orders
              </Link>
              <Link to="/my-rentals" className="p-2 text-slate-500 hover:text-emerald-600 rounded-xl hover:bg-slate-50 transition hidden md:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                <Calendar className="w-4 h-4" /> Rentals
              </Link>
              <Link to="/wishlist" className="p-2 text-slate-500 hover:text-emerald-600 rounded-xl hover:bg-slate-50 transition relative">
                <Heart className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-500 rounded-full"></span>
              </Link>

              <span className="h-5 w-[1px] bg-slate-200 hidden sm:inline"></span>

              {/* User Dropdown Profile Placeholder */}
              <Link to="/profile" className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-xl transition">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-lg text-white font-bold text-sm flex items-center justify-center shadow-inner">
                  U
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-xs font-bold text-slate-900 leading-tight">User Account</p>
                  <p className="text-[10px] font-medium text-slate-400">Verified Member</p>
                </div>
              </Link>
            </div>

          </div>
        </div>
      </nav>
    );
}
    export default Dashboardnavbar;