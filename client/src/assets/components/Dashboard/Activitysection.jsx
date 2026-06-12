import { Clock } from 'lucide-react';
function Activitysection({ activities }) {
    return (
                <section className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-4">
            <Clock className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-base">Recent Platform Activity</h3>
              <p className="text-xs text-slate-400">Your historical actions mapped inside PaperTrail modules[cite: 1].</p>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {activities.map((item) => (
              <div key={item.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                  <p className="text-sm text-slate-700 font-medium">{item.text}</p>
                </div>
                <div className="flex items-center gap-2 pl-5 sm:pl-0">
                  <span className="text-[11px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">
                    {item.time}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      
    );
}
export default Activitysection;