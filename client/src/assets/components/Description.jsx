import { ShoppingBag, RefreshCw, Calendar } from 'lucide-react';
function Description() {
  return (
          <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">How PaperTrail Works </h2>
          <p className="text-slate-500 mt-2">A simple, transparent marketplace for students and book lovers.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">Buy Books </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Find heavily discounted peer-to-peer textbooks and novels directly from other readers.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition">
            <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">Sell Books </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Snap a picture, list your condition parameters, set your price, and clear your shelf.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-lg">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">Rent Books </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Only need a book for a semester? Rent it with automated return reminders to avoid late fees.
            </p>
          </div>
        </div>
      </section>
  );
}

export default Description;