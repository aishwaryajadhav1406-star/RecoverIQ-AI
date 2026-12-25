export function StatCard({ title, value, subtitle, icon: Icon, trend, accent = 'teal' }) {
  const accents = {
    teal: 'bg-teal-50 text-teal-700 border-teal-100',
    navy: 'bg-slate-100 text-navy-900 border-slate-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-900 tabular-nums">
            {value}
          </p>
        </div>
        {Icon && (
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accents[accent] || accents.teal}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="mt-3 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-500">{subtitle}</span>
          {trend && (
            <span className="font-semibold text-emerald-600">{trend}</span>
          )}
        </div>
      )}
    </div>
  );
}
