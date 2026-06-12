import {PlusCircle, Grid, ShoppingBag, Calendar, Heart, HelpCircle} from 'lucide-react';
import { Link } from 'react-router-dom';
function Quickactions() {
    return (
        <section className="mb-12">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Account Directives</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: 'Sell a Book', path: '/add-book', desc: 'Create listing', icon: PlusCircle, bg: 'bg-emerald-50 text-emerald-700' },
              { title: 'My Listings', path: '/my-listings', desc: 'Track inventory', icon: Grid, bg: 'bg-teal-50 text-teal-700' },
              { title: 'My Orders', path: '/my-orders', desc: 'Purchase logs', icon: ShoppingBag, bg: 'bg-blue-50 text-blue-700' },
              { title: 'My Rentals', path: '/my-rentals', desc: 'Active timelines', icon: Calendar, bg: 'bg-purple-50 text-purple-700' },
              { title: 'Wishlist Catalog', path: '/wishlist', desc: 'Saved editions', icon: Heart, bg: 'bg-rose-50 text-rose-700' },
              { title: 'Support Help', path: '/help', desc: 'Resolution panel', icon: HelpCircle, bg: 'bg-slate-100 text-slate-700' },
            ].map((act, i) => {
              const Icon = act.icon;
              return (
                <Link key={i} to={act.path} className="bg-white p-4 rounded-2xl border border-slate-200/60 hover:border-emerald-300 hover:shadow-md transition duration-200 flex flex-col justify-between group">
                  <div className={`${act.bg} w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm tracking-tight leading-snug group-hover:text-emerald-700 transition">{act.title}</h4>
                    <p className="text-[11px] text-slate-400 font-medium mt-0.5">{act.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
    );
}
export default Quickactions;