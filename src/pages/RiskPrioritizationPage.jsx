import { ArrowUpRight, Info, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/useApp';
import { formatCurrency } from '../utils/formatters';

const GROUPS = [
  {
    level: 'High',
    title: 'High Priority (Score 70–100)',
    subtitle: 'Immediate empathetic outreach & personalized restructuring review',
    headerStyle: 'border-rose-200 bg-rose-50/70 text-rose-900',
    barStyle: 'bg-rose-500',
  },
  {
    level: 'Medium',
    title: 'Medium Priority (Score 45–69)',
    subtitle: 'Proactive check-ins, due-date alignment, and split-payment bridges',
    headerStyle: 'border-amber-200 bg-amber-50/70 text-amber-900',
    barStyle: 'bg-amber-500',
  },
  {
    level: 'Low',
    title: 'Low Priority (Score 0–44)',
    subtitle: 'Gentle digital reminders & self-serve UPI/autopay nudges',
    headerStyle: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
    barStyle: 'bg-emerald-500',
  },
];

export function RiskPrioritizationPage() {
  const { borrowers } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return borrowers
      .filter(
        (b) =>
          !q ||
          b.name.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.hardshipFlag.toLowerCase().includes(q)
      )
      .sort((a, b) => b.prioritizationScore - a.prioritizationScore);
  }, [borrowers, query]);

  const visibleGroups =
    activeTab === 'All' ? GROUPS : GROUPS.filter((g) => g.level === activeTab);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Risk Prioritization Queue
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Borrowers grouped by High, Medium, and Low priority to sequence supportive outreach.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search borrower or hardship..."
              className="w-56 rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-navy-900 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            {['All', 'High', 'Medium', 'Low'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Methodological Explainer */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-navy-900">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
          <Info className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-navy-900">
            About the 0–100 Prioritization Score
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
            This illustrative score (0–100) indicates <strong>outreach urgency and support priority</strong>{' '}
            based on days overdue, balance size, and responsiveness—it is{' '}
            <strong>not a probability of default</strong> and never triggers automated penalties or
            adverse credit actions.
          </p>
        </div>
      </div>

      {/* Priority Groups */}
      <div className="space-y-6">
        {visibleGroups.map((group) => {
          const items = filtered.filter((b) => b.riskLevel === group.level);
          return (
            <section
              key={group.level}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
            >
              <div className={`flex flex-col justify-between gap-2 border-b px-6 py-4 sm:flex-row sm:items-center ${group.headerStyle}`}>
                <div>
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" />
                    <h2 className="font-display text-base font-bold">{group.title}</h2>
                  </div>
                  <p className="mt-0.5 text-xs opacity-80">{group.subtitle}</p>
                </div>
                <span className="self-start rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-navy-900 sm:self-center">
                  {items.length} accounts
                </span>
              </div>

              {items.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No borrowers in this tier match your search.
                </div>
              ) : (
                <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((b) => (
                    <div
                      key={b.id}
                      onClick={() => navigate(`/borrowers/${b.id}`)}
                      className="group cursor-pointer rounded-xl border border-slate-200/90 bg-slate-50/50 p-4 transition-all hover:border-teal-300 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-navy-900 group-hover:text-teal-700">
                            {b.name}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {b.id} · {b.loanType}
                          </p>
                        </div>
                        <RiskBadge level={b.riskLevel} />
                      </div>

                      {/* Score Bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-500">
                            Prioritization Score
                          </span>
                          <span className="font-display font-bold text-navy-900 tabular-nums">
                            {b.prioritizationScore} / 100
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full transition-all ${group.barStyle}`}
                            style={{ width: `${b.prioritizationScore}%` }}
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs">
                        <div>
                          <span className="text-slate-500">Balance: </span>
                          <span className="font-bold text-navy-900 tabular-nums">
                            {formatCurrency(b.outstandingBalance)}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-semibold text-teal-700">
                          {b.daysOverdue}d overdue
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
