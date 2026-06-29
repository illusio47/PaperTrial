import {PlusCircle, Grid, ShoppingBag, Calendar, Heart, HelpCircle} from 'lucide-react';
import { Link } from 'react-router-dom';

function Quickactions() {
    return (
        <section className="mb-16 relative isolation-isolate px-1">
            {/* Injecting PaperTrail Aurora Design System styles and animations locally */}
            <style>{`
                @keyframes aurora-border-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .aurora-action-card {
                    background: linear-gradient(135deg, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.1) 100%);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.04);
                    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .aurora-action-card:hover {
                    transform: translateY(-5px);
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
                    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.6), 0 0 30px -5px rgba(16, 185, 129, 0.15);
                }
                .aurora-action-card:hover::after {
                    content: '';
                    position: absolute;
                    inset: -1px;
                    border-radius: 24px;
                    padding: 1px;
                    background: linear-gradient(90deg, #10b981, #06b6d4, #10b981);
                    background-size: 200% auto;
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    pointer-events: none;
                    animation: aurora-border-shift 4s linear infinite;
                }
                .aurora-icon-wrapper {
                    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
                }
            `}</style>

            {/* Section Header with Sleek Sidebar Indicator */}
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-slate-800/40">
                <span className="w-1 h-3.5 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
                <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest antialiased">
                    Account Directives
                </h3>
            </div>

            {/* Main Interactive Grid Elements */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
                {[
                  { title: 'Sell a Book', path: '/add-book', desc: 'Create listing', icon: PlusCircle, bg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
                  { title: 'My Listings', path: '/user/listings', desc: 'Track inventory', icon: Grid, bg: 'bg-teal-500/10 text-teal-400 border border-teal-500/20' },
                  { title: 'My Orders', path: '/user/orders', desc: 'Purchase logs', icon: ShoppingBag, bg: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' },
                  { title: 'My Rentals', path: '/user/rentals', desc: 'Active timelines', icon: Calendar, bg: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' },
                  { title: 'Wishlist Catalog', path: '/user/wishlist', desc: 'Saved editions', icon: Heart, bg: 'bg-rose-500/10 text-rose-400 border border-rose-500/20' },
                  { title: 'Support Help', path: '/help', desc: 'Resolution panel', icon: HelpCircle, bg: 'bg-slate-500/10 text-slate-400 border border-slate-500/20' },
                ].map((act, i) => {
                  const Icon = act.icon;
                  return (
                    <Link 
                      key={i} 
                      to={act.path} 
                      className="aurora-action-card p-5 rounded-[24px] relative flex flex-col justify-between group overflow-hidden"
                    >
                      {/* Interactive Subtle Glow Spot */}
                      <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500/5 to-cyan-500/5 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      
                      {/* Modernised Floating Icon Module */}
                      <div className={`${act.bg} aurora-icon-wrapper w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-105 group-hover:shadow-lg`}>
                        <Icon className="w-4 h-4 transition-transform duration-500 group-hover:rotate-[8deg]" />
                      </div>
                      
                      {/* Meta Card Copy Block */}
                      <div className="relative z-10">
                        <h4 className="font-bold text-slate-200 text-sm tracking-tight leading-snug group-hover:text-emerald-400 transition-colors duration-300">
                          {act.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-semibold tracking-wide mt-1 group-hover:text-slate-400 transition-colors duration-300">
                          {act.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>
        </section>
    );
}

export default Quickactions;