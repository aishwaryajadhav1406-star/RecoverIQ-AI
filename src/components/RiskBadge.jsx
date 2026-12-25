export function RiskBadge({ level }) {
  const styles = {
    High: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20',
    Low: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20',
  };

  const dots = {
    High: 'bg-rose-500',
    Medium: 'bg-amber-500',
    Low: 'bg-emerald-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        styles[level] || styles.Low
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[level] || dots.Low}`} />
      {level} Risk
    </span>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    'Pending Review': 'bg-amber-50 text-amber-700 border-amber-200',
    Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Edited: 'bg-teal-50 text-teal-700 border-teal-200',
    Deferred: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        styles[status] || styles['Pending Review']
      }`}
    >
      {status}
    </span>
  );
}
