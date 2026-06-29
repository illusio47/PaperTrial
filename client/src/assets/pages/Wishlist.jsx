import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, Search, Filter, BookOpen, Star, Trash2, ShoppingCart, 
  Calendar, Layers, Tag, DollarSign, TrendingUp, Sparkles, 
  AlertCircle, ArrowRight, Eye, ChevronRight, HelpCircle 
} from 'lucide-react';

export default function Wishlist() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  // Realistic Dummy Wishlist Data Array (8 Sample Books)
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: "Introduction to Algorithms",
      author: "Thomas H. Cormen",
      category: "Computer Science",
      condition: "Like New",
      rating: 5,
      price: 550,
      rentPrice: 15,
      availability: "Both",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400",
      tag: "Top Pick",
      priceDrop: { old: 650, current: 550, saved: 100 }
    },
    {
      id: 2,
      title: "Standard Engineering Mathematics",
      author: "H.K. Dass",
      category: "Engineering",
      condition: "Good",
      rating: 4,
      price: 420,
      rentPrice: 12,
      availability: "Both",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
      tag: "Recommended"
    },
    {
      id: 3,
      title: "Cracking the Coding Interview",
      author: "Gayle Laakmann McDowell",
      category: "Computer Science",
      condition: "Excellent",
      rating: 5,
      price: 600,
      rentPrice: 0,
      availability: "Sale",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400",
      tag: "Trending",
      priceDrop: { old: 750, current: 600, saved: 150 }
    },
    {
      id: 4,
      title: "Robbins Basic Pathology",
      author: "Vinay Kumar",
      category: "Medical",
      condition: "Excellent",
      rating: 5,
      price: 1200,
      rentPrice: 35,
      availability: "Both",
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 5,
      title: "Principles of Corporate Finance",
      author: "Richard Brealey",
      category: "Business",
      condition: "Fair",
      rating: 3,
      price: 310,
      rentPrice: 10,
      availability: "Both",
      image: "https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 6,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      category: "Novels",
      condition: "Like New",
      rating: 4,
      price: 180,
      rentPrice: 8,
      availability: "Both",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 7,
      title: "Quantitative Aptitude",
      author: "R.S. Aggarwal",
      category: "Competitive Exams",
      condition: "Good",
      rating: 4,
      price: 290,
      rentPrice: 0,
      availability: "Sale",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400",
      priceDrop: { old: 340, current: 290, saved: 50 }
    },
    {
      id: 8,
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Computer Science",
      condition: "Excellent",
      rating: 5,
      price: 0,
      rentPrice: 14,
      availability: "Rent",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400"
    }
  ]);

  // Secondary Modules Dummy Data Arrays
  const recommendations = [
    { id: 101, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 150, image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400' },
    { id: 102, title: 'Zero to One', author: 'Peter Thiel', price: 220, image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400' },
    { id: 103, title: 'Atomic Habits', author: 'James Clear', price: 250, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 104, title: 'Sapiens', author: 'Yuval Noah Harari', price: 290, image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
  ];

  const recentlyViewed = [
    { id: 201, title: 'Fundamentals of Physics', author: 'Halliday & Resnick', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400' },
    { id: 202, title: 'Macroeconomics', author: 'N. Gregory Mankiw', image: 'https://images.unsplash.com/photo-1614849963640-9cc74b2a826f?auto=format&fit=crop&q=80&w=400' },
    { id: 203, title: 'The Alchemist', author: 'Paulo Coelho', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { id: 204, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400' },
  ];

  // Remove Item Handler
  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  // Filter Computations
  const filteredItems = wishlistItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesAvailability = availabilityFilter === 'All' || 
                               (availabilityFilter === 'Sale' && (item.availability === 'Sale' || item.availability === 'Both')) ||
                               (availabilityFilter === 'Rent' && (item.availability === 'Rent' || item.availability === 'Both'));
    return matchesSearch && matchesCategory && matchesAvailability;
  });

  const featuredItems = wishlistItems.filter(item => item.tag);
  const priceDropItems = wishlistItems.filter(item => item.priceDrop);

  return (
    <div className="min-h-screen bg-[#080E10] font-sans text-slate-300 flex flex-col relative overflow-hidden isolation-isolate">
      {/* PaperTrail Aurora System Graphics and Micro Styles */}
      <style>{`
        @keyframes aurora-slow-flow {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(40px, -40px) scale(1.15) rotate(90deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
        }
        @keyframes aurora-pulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.25; transform: scale(1.05); }
        }
        .animate-aurora-bg {
          animation: aurora-slow-flow 20s infinite alternate ease-in-out;
        }
        .animate-aurora-glow {
          animation: aurora-pulse 6s infinite ease-in-out;
        }
        .aurora-panel {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.15) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }
        .aurora-interactive-card {
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .aurora-interactive-card:hover {
          transform: translateY(-5px);
          border-color: rgba(16, 185, 129, 0.25);
          box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px -5px rgba(16, 185, 129, 0.1);
        }
        .aurora-input-wrapper {
          position: relative;
          border-radius: 12px;
          padding: 1px;
          background: rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
        }
        .aurora-input-wrapper:focus-within {
          background: linear-gradient(90deg, #10b981, #06b6d4);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>

      {/* Decorative Technical Layout Layers */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 blur-[120px] animate-aurora-bg pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/10 to-teal-500/15 blur-[140px] animate-aurora-bg pointer-events-none -z-10" style={{ animationDelay: '-5s' }} />

      {/* ==================== 1. HEADER SECTION ==================== */}
      <div className="backdrop-blur-md bg-[#080E10]/70 border-b border-slate-800/40 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-600 to-cyan-500 p-2.5 rounded-xl shadow-lg text-white transition-transform duration-300 hover:scale-105">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white antialiased">My Wishlist</h1>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Your saved books and future reading list.</p>
            </div>
          </div>
          <div className="relative group/btn">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300" />
            <Link to="/" className="relative inline-flex items-center justify-center bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md flex-shrink-0 active:scale-[0.98]">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full relative z-10">

        {/* ==================== 2. STATISTICS CARD STRIPS ==================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[
            { label: "Total Saved Books", value: wishlistItems.length, icon: Layers, bg: "bg-slate-900 text-slate-400 border-slate-800/60" },
            { label: "Books For Sale", value: wishlistItems.filter(i => i.availability === 'Sale' || i.availability === 'Both').length, icon: Tag, bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/10" },
            { label: "Available for Rent", value: wishlistItems.filter(i => i.availability === 'Rent' || i.availability === 'Both').length, icon: Calendar, bg: "bg-teal-500/10 text-teal-400 border-teal-500/10" },
            { label: "Estimated Value", value: `₹${wishlistItems.reduce((acc, curr) => acc + curr.price, 0)}`, icon: DollarSign, bg: "bg-blue-500/10 text-blue-400 border-blue-500/10" },
          ].map((card, i) => (
            <div key={i} className="aurora-panel p-5 rounded-[22px] flex items-center gap-4 border border-slate-800/40 shadow-xl group transition-all duration-300 hover:border-slate-700/40">
              <div className={`${card.bg} p-3 rounded-xl border flex items-center justify-center shadow-inner`}>
                <card.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5">{card.label}</span>
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">{card.value}</span>
              </div>
            </div>
          ))}
        </section>

        {/* ==================== 3. PRICE DROP ALERTS SECTION ==================== */}
        {priceDropItems.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-3 mb-5 pb-2 border-b border-slate-800/40">
              <span className="w-1 h-3.5 bg-rose-500 rounded-full animate-pulse"></span>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest antialiased">
                Live Budget Enhancements
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {priceDropItems.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-rose-500/5 border border-rose-500/20 rounded-2xl p-5 flex items-center justify-between gap-4 shadow-xl transition-all hover:border-rose-500/30">
                  <div className="min-w-0">
                    <span className="text-[9px] bg-rose-500 text-white font-black uppercase px-2.5 py-0.5 rounded-md tracking-widest border border-white/5 shadow-sm">Price Drop Alert</span>
                    <h4 className="font-bold text-slate-200 text-sm mt-3 truncate">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">Now available at a cheaper valuation.</p>
                  </div>
                  <div className="text-center flex-shrink-0 bg-slate-950 p-3 rounded-xl border border-rose-500/10 shadow-inner min-w-[85px]">
                    <span className="text-[10px] text-slate-600 line-through font-bold block">₹{item.priceDrop.old}</span>
                    <span className="text-base font-black text-rose-400 block mt-0.5">₹{item.priceDrop.current}</span>
                    <span className="text-[9px] text-rose-300 font-bold bg-rose-500/10 px-1.5 py-0.5 rounded block mt-1.5">Save ₹{item.priceDrop.saved}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================== 4. FEATURED SAVED BOOKS SECTION ==================== */}
        {featuredItems.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-800/40">
              <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest antialiased">
                Featured Selections
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredItems.slice(0, 3).map((book) => (
                <div key={book.id} className="aurora-panel rounded-2xl border border-emerald-500/20 shadow-xl p-5 flex gap-4 transition-all duration-400 hover:border-emerald-500/40 hover:-translate-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl border-l border-b border-white/5 shadow-md z-10 flex items-center gap-1.5">
                    <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='white'><path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'/></svg>" className="w-2.5 h-2.5" alt="star" />
                    <span>{book.tag}</span>
                  </div>
                  <div className="w-20 aspect-[3/4] bg-slate-950 rounded-xl overflow-hidden flex-shrink-0 border border-slate-800/80 shadow-md">
                    <img src={book.image} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <h4 className="font-bold text-slate-100 text-sm tracking-tight line-clamp-1 group-hover:text-emerald-400 transition-colors duration-300">{book.title}</h4>
                      <p className="text-xs text-slate-500 font-semibold mt-1">by {book.author}</p>
                      <div className="flex items-center gap-0.5 mt-2 text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/5 w-fit">
                        {Array.from({ length: book.rating }).map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-2">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-slate-600 block mb-0.5">Buy Pricing</span>
                        <span className="text-sm font-black text-slate-200">{book.price ? `₹${book.price}` : '---'}</span>
                      </div>
                      <button className="bg-slate-900 hover:bg-emerald-600 text-slate-400 hover:text-white border border-slate-800 hover:border-transparent p-2 rounded-xl transition-all duration-300 shadow-sm active:scale-90">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================== 5. SEARCH AND FILTER CONTROLS ==================== */}
        <section className="aurora-glass p-4 rounded-2xl border border-slate-800/40 shadow-lg flex flex-col md:flex-row gap-3 mb-8">
          <div className="aurora-input-glow flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text" 
              placeholder="Search wishlist items by title or author..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0B1416] text-slate-200 placeholder-slate-600 rounded-[11px] pl-10 pr-4 py-2.5 text-xs font-medium focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2 sm:flex-nowrap">
            <div className="relative rounded-xl p-[1px] bg-slate-800">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8"
              >
                <option value="All" className="bg-[#0B1416]">All Categories</option>
                <option value="Computer Science" className="bg-[#0B1416]">Computer Science</option>
                <option value="Engineering" className="bg-[#0B1416]">Engineering</option>
                <option value="Medical" className="bg-[#0B1416]">Medical</option>
                <option value="Business" className="bg-[#0B1416]">Business</option>
                <option value="Novels" className="bg-[#0B1416]">Novels</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            <div className="relative rounded-xl p-[1px] bg-slate-800">
              <select 
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="bg-[#0B1416] text-slate-300 rounded-[11px] px-4 py-2.5 text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8"
              >
                <option value="All" className="bg-[#0B1416]">All Availability States</option>
                <option value="Sale" className="bg-[#0B1416]">Available for Sale</option>
                <option value="Rent" className="bg-[#0B1416]">Available for Rent</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2.5 pointer-events-none text-slate-500">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 6. CORE WISHLIST GRID COMPONENT ==================== */}
        <section className="mb-16">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((book) => (
                <div key={book.id} className="aurora-glass aurora-interactive-card rounded-[24px] overflow-hidden flex flex-col group relative border border-slate-800/40 shadow-xl">
                  <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-emerald-500/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  {/* Aspect Media Area */}
                  <div className="relative aspect-[4/5] bg-slate-950 overflow-hidden border-b border-slate-900/50">
                    <img src={book.image} alt={book.title} className="w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:brightness-[0.95]" />
                    
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                      <span className="bg-gradient-to-r from-emerald-600/90 to-teal-600/90 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border border-white/5 shadow-sm backdrop-blur-md">
                        {book.category}
                      </span>
                      <span className="bg-slate-950/75 backdrop-blur-md text-slate-300 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-white/5">
                        {book.condition}
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => removeFromWishlist(book.id)}
                      className="absolute top-3 right-3 p-2.5 bg-slate-900/90 backdrop-blur-md rounded-xl text-slate-500 hover:text-rose-400 border border-slate-800/40 shadow-sm transition-all duration-300 transform active:scale-90"
                      title="Remove asset wrapper"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Copy Info Data */}
                  <div className="p-5 flex-1 flex flex-col justify-between relative z-10">
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-200 text-base leading-snug line-clamp-1 group-hover:text-emerald-400 transition-colors duration-300">{book.title}</h4>
                      <p className="text-xs text-slate-500 font-semibold mt-1">by {book.author}</p>
                      <div className="flex items-center gap-0.5 text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/5 w-fit mt-2">
                        {Array.from({ length: book.rating }).map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                      </div>
                    </div>

                    {/* Pricing structures */}
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-900 text-center mb-5 bg-[#0A1214] p-3 rounded-xl border border-slate-900 shadow-inner">
                      <div>
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Buy outright</span>
                        <span className="text-sm font-black text-slate-200">{book.price > 0 ? `₹${book.price}` : '---'}</span>
                      </div>
                      <div className="border-l border-slate-800/80 pl-1">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest block mb-0.5">Rent / day</span>
                        <span className="text-sm font-black text-slate-200">{book.rentPrice > 0 ? `₹${book.rentPrice}` : '---'}</span>
                      </div>
                    </div>

                    {/* Operational Triggers */}
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        {book.price > 0 && (
                          <button className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold py-2.5 rounded-xl transition-all duration-300 shadow-sm active:scale-95">
                            Buy Now
                          </button>
                        )}
                        {book.rentPrice > 0 && (
                          <button className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-300 shadow-md shadow-emerald-950/40 active:scale-95">
                            Rent Now
                          </button>
                        )}
                      </div>
                      <Link to="/book/1" className="text-[11px] font-bold text-slate-500 hover:text-emerald-400 text-center block transition-colors duration-200 underline underline-offset-4 decoration-slate-800">
                        View Specification Parameters
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            /* EMPTY STATE MODULE */
            <div className="aurora-glass rounded-[32px] border border-dashed border-slate-800/60 p-16 sm:p-24 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.01] to-transparent pointer-events-none" />
              <div className="bg-slate-900 border border-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 text-slate-500 shadow-inner">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">Your wishlist is empty.</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8 font-medium leading-relaxed">Save standard textbooks, context reviews, or novels to tracking grids for subsequent checkout processing.</p>
              
              <div className="inline-block relative group/emptybtn">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur opacity-30 group-hover/emptybtn:opacity-50 transition duration-300" />
                <Link to="/" className="relative bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg inline-block transition-all duration-300 active:scale-[0.98]">
                  Browse Books
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* ==================== 7. RECOMMENDED BOOKS LAYER ==================== */}
        <section className="bg-[#090F11] border border-slate-800/40 rounded-[32px] p-6 sm:p-10 relative overflow-hidden shadow-2xl mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-500/15 to-cyan-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-aurora-glow" />
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8 pb-4 border-b border-slate-800/60 relative z-10">
            <div>
              <span className="text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full tracking-widest shadow-sm">Algorithmic Match</span>
              <h3 className="text-xl sm:text-2xl font-black mt-3 tracking-tight text-slate-100 antialiased">Books You May Like</h3>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest text-emerald-400 hover:text-cyan-400 flex items-center gap-1.5 transition-colors duration-300 group/all self-start sm:self-auto">
              <span>See All Suggestions</span> <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/all:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {recommendations.map((rec) => (
              <div key={rec.id} className="bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/40 backdrop-blur-md rounded-2xl p-4 flex flex-col justify-between hover:bg-slate-900/80 transition-all duration-400 group/rec hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[3/4] bg-slate-950 rounded-xl overflow-hidden border border-slate-800/60 shadow-md mb-4">
                  <img src={rec.image} alt={rec.title} className="w-full h-full object-cover transition-transform duration-500 group-hover/rec:scale-105 group-hover/rec:brightness-[0.95]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200 text-xs tracking-tight line-clamp-1 group-hover/rec:text-emerald-400 transition-colors duration-300">{rec.title}</h4>
                  <p className="text-[11px] text-slate-500 font-semibold mt-1 truncate">by {rec.author}</p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                    <span className="text-sm font-black text-emerald-400">₹{rec.price}</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 transition-transform duration-300 group-hover/rec:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== 8. RECENTLY VIEWED BOOKS SECTION ==================== */}
        <section className="aurora-panel p-6 rounded-[24px] border border-slate-800/40 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-800/40">
            <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest antialiased">
              Recently Viewed Books
            </h3>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-slate-800 select-none">
            {recentlyViewed.map((view) => (
              <div key={view.id} className="flex-shrink-0 w-36 bg-slate-900/40 border border-slate-800/60 hover:border-slate-700/40 p-3 rounded-xl text-center group/view cursor-pointer hover:bg-slate-900/80 transition-all duration-300 shadow-md">
                <div className="aspect-[3/4] rounded-lg overflow-hidden mb-3 bg-slate-950 shadow-sm border border-slate-800/40">
                  <img src={view.image} alt={view.title} className="w-full h-full object-cover transition-transform duration-500 group-hover/view:scale-105" />
                </div>
                <h4 className="font-bold text-slate-200 text-[11px] truncate leading-tight transition-colors duration-200 group-hover/view:text-emerald-400">{view.title}</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1 truncate">by {view.author}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ==================== 9. FOOTER ==================== */}
      <footer className="bg-[#050809] text-slate-500 border-t border-slate-900 py-12 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 text-xs font-medium">
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Wishlist Utility</h5>
            <p className="text-slate-500 leading-relaxed max-w-xs font-normal">
              Platform notifications track active peer inventory shifts to dynamically adjust budget estimates.
            </p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Support Channel</h5>
            <p className="text-emerald-400 font-semibold tracking-wide">wishlist-help@papertrail.com</p>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Documentation</h5>
            <ul className="space-y-2.5">
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Price Drop Tracking</Link></li>
              <li><Link to="/help" className="hover:text-emerald-400 transition-colors">Rental Terms</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-slate-300 font-bold uppercase tracking-widest mb-4 border-l-2 border-emerald-500 pl-2.5">Regulations</h5>
            <ul className="space-y-2.5">
              <li><Link to="/privacy" className="hover:text-emerald-400 transition-colors">Data Security Protocols</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-950 mt-10 pt-6 text-center text-slate-600 text-[11px] font-normal tracking-wide">
          <p>© {new Date().getFullYear()} PaperTrail. Peer-to-Peer Academic Inventory Network Tracker.</p>
        </div>
      </footer>

    </div>
  );
}