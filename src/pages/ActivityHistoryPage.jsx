import { Activity, ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/useApp';

export function ActivityHistoryPage() {
  const { allActivities } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const types = useMemo(
    () => ['All', ...Array.from(new Set(allActivities.map((a) => a.type)))],
    [allActivities]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allActivities.filter((a) => {
      const matchesQuery =
        !q ||
        a.borrowerName.toLowerCase().includes(q) ||
        a.note.toLowerCase().includes(q) ||
        a.actor.toLowerCase().includes(q);
      const matchesType = typeFilter === 'All' || a.type === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [allActivities, query, typeFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Activity & Audit History
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Complete chronological log of supportive outreach, portal updates, and AI review decisions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search logs..."
              className="w-48 rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-navy-900 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 focus:border-teal-500 focus:outline-none"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Activity Types' : t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="divide-y divide-slate-100">
          {filtered.map((act) => (
            <div
              key={act.id}
              onClick={() => navigate(`/borrowers/${act.borrowerId}`)}
              className="flex cursor-pointer flex-col justify-between gap-3 p-5 transition-colors hover:bg-ice-50/70 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Activity className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-navy-900">
                      {act.borrowerName}
                    </span>
                    <RiskBadge level={act.riskLevel} />
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                      {act.type}
                    </span>
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                      {act.outcome}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{act.note}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                <div className="text-right">
                  <p className="text-xs font-semibold text-navy-900">{act.actor}</p>
                  <p className="text-[11px] text-slate-400">{act.date}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                  Borrower
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="p-10 text-center text-sm text-slate-500">
              No activity entries match your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
