import {
  AlertTriangle,
  ArrowUpRight,
  CalendarClock,
  IndianRupee,
  Search,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import { formatCurrency } from '../../utils/formatters';
import { RiskBadge } from '../RiskBadge';
import { StatCard } from '../StatCard';

export function AgentDashboard() {
  const { auth, borrowers, allActivities } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [dueOnly, setDueOnly] = useState(false);

  // Agent sees assigned borrowers (defaulting to Ananya Sharma when in Agent view, or all if none match)
  const assignedBorrowers = useMemo(() => {
    const mine = borrowers.filter((b) => b.assignedAgent === auth.name);
    return mine.length > 0 ? mine : borrowers.slice(0, 6);
  }, [borrowers, auth.name]);

  const highPriorityCount = assignedBorrowers.filter((b) => b.riskLevel === 'High').length;
  const followUpsDueCount = assignedBorrowers.filter((b) => b.followUpDue).length;
  const totalOutstanding = assignedBorrowers.reduce((sum, b) => sum + b.outstandingBalance, 0);

  const filteredBorrowers = useMemo(() => {
    return assignedBorrowers.filter((b) => {
      const matchesQuery =
        !query.trim() ||
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.id.toLowerCase().includes(query.toLowerCase()) ||
        b.loanType.toLowerCase().includes(query.toLowerCase());
      const matchesRisk = riskFilter === 'All' || b.riskLevel === riskFilter;
      const matchesDue = !dueOnly || b.followUpDue;
      return matchesQuery && matchesRisk && matchesDue;
    });
  }, [assignedBorrowers, query, riskFilter, dueOnly]);

  const recentActivities = allActivities.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Agent Workspace
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back, {auth.name}. Prioritize supportive outreach for your assigned accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/ai-recommendations')}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
        >
          Review AI Outreach Drafts
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Assigned Borrowers"
          value={assignedBorrowers.length}
          subtitle="Active portfolio accounts"
          icon={Users}
          accent="navy"
        />
        <StatCard
          title="High-Priority Accounts"
          value={highPriorityCount}
          subtitle="Needs empathetic outreach"
          icon={AlertTriangle}
          accent="rose"
        />
        <StatCard
          title="Follow-ups Due"
          value={followUpsDueCount}
          subtitle="Scheduled within 48h"
          icon={CalendarClock}
          accent="amber"
        />
        <StatCard
          title="Total Outstanding"
          value={formatCurrency(totalOutstanding)}
          subtitle="Across assigned accounts"
          icon={IndianRupee}
          accent="teal"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Borrower Table */}
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs xl:col-span-2">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Assigned Borrowers
              </h2>
              <p className="text-xs text-slate-500">
                Click any borrower row to view risk factors and log follow-up activity.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter name or ID..."
                  className="w-44 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-navy-900 focus:border-teal-500 focus:outline-none"
              >
                <option value="All">All Risk Levels</option>
                <option value="High">High Risk</option>
                <option value="Medium">Medium Risk</option>
                <option value="Low">Low Risk</option>
              </select>
              <button
                type="button"
                onClick={() => setDueOnly((v) => !v)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  dueOnly
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Due Only
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Borrower</th>
                  <th className="px-5 py-3">Outstanding</th>
                  <th className="px-5 py-3">Days Overdue</th>
                  <th className="px-5 py-3">Risk Level</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBorrowers.map((b) => (
                  <tr
                    key={b.id}
                    onClick={() => navigate(`/borrowers/${b.id}`)}
                    className="cursor-pointer transition-colors hover:bg-ice-50/70"
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-navy-900">{b.name}</div>
                      <div className="text-xs text-slate-500">
                        {b.id} · {b.loanType}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-navy-900 tabular-nums">
                      {formatCurrency(b.outstandingBalance)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-slate-700 tabular-nums">
                        {b.daysOverdue} days
                      </span>
                      {b.followUpDue && (
                        <span className="ml-2 inline-flex rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                          Due
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <RiskBadge level={b.riskLevel} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                        Inspect
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredBorrowers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-500">
                      No assigned borrowers match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-navy-900">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => navigate('/activity-history')}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                onClick={() => navigate(`/borrowers/${act.borrowerId}`)}
                className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-teal-200 hover:bg-ice-50/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-navy-900">
                    {act.borrowerName}
                  </span>
                  <span className="text-[11px] text-slate-400">{act.date}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-teal-700">
                  {act.type} · {act.outcome}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600">{act.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
