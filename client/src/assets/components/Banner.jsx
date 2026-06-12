function Banner() {
  return (
          <section className="bg-slate-900 text-white my-12 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
              Ready to clear out your old semester books? 
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Don't let valuable knowledge sit gathering dust. List your books on PaperTrail today, support circular consumption, and earn pocket money[cite: 5, 30].
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto flex-shrink-0">
            <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg text-center">
              Start Selling Now 
            </button>
            <button className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white border border-slate-700 font-semibold px-6 py-3.5 rounded-xl transition text-center">
              Learn More
            </button>
          </div>
        </div>
      </section> 

    );
}   
     export default Banner;
    