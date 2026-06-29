import { ShoppingBag, RefreshCw, Calendar } from 'lucide-react';

function Description() {
  return (
    <section className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 isolation-isolate overflow-hidden">
      {/* High-Fidelity UI Custom Style Layer */}
      <style>{`
        @keyframes subtle-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .premium-card-lift {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(248, 250, 252, 0.3) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .premium-card-lift:hover {
          transform: translateY(-8px) scale(1.01);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.6) 100%);
          box-shadow: 0 30px 60px -15px rgba(15, 23, 42, 0.08), 0 0 40px -5px rgba(16, 185, 129, 0.05);
        }
        .animate-float-slow {
          animation: subtle-float 6s infinite ease-in-out;
        }
      `}</style>

      {/* Subtle Abstract Background Assets */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none -z-10" style={{ animationDelay: '-3s' }} />

      {/* Header Framework Layout */}
      <div className="text-center mb-20 relative z-10 flex flex-col items-center">
        <div className="mb-4 transform transition-transform duration-300 hover:scale-[1.02]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            Workflow Overview
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] selection:bg-emerald-500/20">
          How <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">PaperTrail</span> Works
        </h2>
        <p className="text-slate-500 mt-4 text-base sm:text-lg max-w-xl font-medium antialiased">
          A simple, transparent marketplace for students and book lovers.
        </p>
      </div>
      
      {/* Cards Matrix Framework */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        
        {/* Step 1 Card */}
        <div className="premium-card-lift p-8 rounded-[28px] border border-slate-200/60 dark:border-slate-800/60 text-center flex flex-col items-center group relative overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="w-14 h-14 bg-emerald-50 border border-emerald-100/50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-600/20">
            <ShoppingBag className="w-6 h-6 transition-transform duration-500 group-hover:rotate-[6deg]" />
          </div>
          <h3 className="font-bold text-xl mb-3 text-slate-800 dark:text-slate-100 tracking-tight">
            Buy Books
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs font-normal antialiased">
            Find heavily discounted peer-to-peer textbooks and novels directly from other readers.
          </p>
          
          {/* Subtle Decorative Step Number Overlay */}
          <span className="absolute bottom-2 right-6 text-7xl font-black text-slate-900/[0.02] select-none pointer-events-none transition-colors duration-300 group-hover:text-emerald-500/[0.03]">01</span>
        </div>

        {/* Step 2 Card */}
        <div className="premium-card-lift p-8 rounded-[28px] border border-slate-200/60 dark:border-slate-800/60 text-center flex flex-col items-center group relative overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="w-14 h-14 bg-teal-50 border border-teal-100/50 text-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-600/20">
            <RefreshCw className="w-6 h-6 transition-transform duration-750 group-hover:rotate-[180deg]" />
          </div>
          <h3 className="font-bold text-xl mb-3 text-slate-800 dark:text-slate-100 tracking-tight">
            Sell Books
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs font-normal antialiased">
            Snap a picture, list your condition parameters, set your price, and clear your shelf.
          </p>
          
          <span className="absolute bottom-2 right-6 text-7xl font-black text-slate-900/[0.02] select-none pointer-events-none transition-colors duration-300 group-hover:text-teal-500/[0.03]">02</span>
        </div>

        {/* Step 3 Card */}
        <div className="premium-card-lift p-8 rounded-[28px] border border-slate-200/60 dark:border-slate-800/60 text-center flex flex-col items-center group relative overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="w-14 h-14 bg-blue-50 border border-blue-100/50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-600/20">
            <Calendar className="w-6 h-6 transition-transform duration-500 group-hover:scale-105" />
          </div>
          <h3 className="font-bold text-xl mb-3 text-slate-800 dark:text-slate-100 tracking-tight">
            Rent Books
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs font-normal antialiased">
            Only need a book for a semester? Rent it with automated return reminders to avoid late fees.
          </p>
          
          <span className="absolute bottom-2 right-6 text-7xl font-black text-slate-900/[0.02] select-none pointer-events-none transition-colors duration-300 group-hover:text-blue-500/[0.03]">03</span>
        </div>

      </div>
    </section>
  );
}

export default Description;