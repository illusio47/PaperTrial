import React from 'react';

export default function AdminStatCard({ title, value, icon: IconComponent, color = "emerald" }) {
  
  // Style dictionary maps to create contextual color variations
  const colorMap = {
    emerald: { text: "text-emerald-600", bg: "bg-emerald-50", border: "hover:border-emerald-200" },
    teal: { text: "text-teal-600", bg: "bg-teal-50", border: "hover:border-teal-200" },
    blue: { text: "text-blue-600", bg: "bg-blue-50", border: "hover:border-blue-200" },
    rose: { text: "text-rose-600", bg: "bg-rose-50", border: "hover:border-rose-200" },
    purple: { text: "text-purple-600", bg: "bg-purple-50", border: "hover:border-purple-200" },
    amber: { text: "text-amber-600", bg: "bg-amber-50", border: "hover:border-amber-200" },
  };

  const activeTheme = colorMap[color] || colorMap.emerald;

  return (
    <div className={`bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex items-center justify-between hover:shadow-md transition-all duration-300 group ${activeTheme.border}`}>
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 truncate">
          {title}
        </p>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-none">
          {value}
        </h3>
      </div>
      <div className={`${activeTheme.bg} ${activeTheme.text} p-3.5 rounded-xl flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-inner`}>
        <IconComponent className="w-5 h-5" />
      </div>
    </div>
  );
}