import { ArrowUpRight, Filter, Search, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/useApp';
import { formatCurrency } from '../utils/formatters';

export function BorrowersPage() {
  const { borrowers, searchQuery, setSearchQuery } = useApp();
  const navigate = useNavigate();

  const [riskFilter, setRiskFilter] = useState('All');
  const [agentFilter, setAgentFilter] = useState('All');
  const [sortBy, setSortBy] = useState('score_desc');

  const uniqueAgents = useMemo(
    () => Array.from(new Set(borrowers.map((b) => b.assignedAgent))),
    [borrowers]
  );

  const filtered = useMemo(() => {
    const list = borrowers.filter((b) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.loanType.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q);
      const matchesRisk = riskFilter === 'All' || b.riskLevel === riskFilter;
      const matchesAgent = agentFilter === 'All' || b.assignedAgent === agentFilter;
      return matchesQuery && matchesRisk && matchesAgent;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'score_desc') return b.prioritizationScore - a.prioritizationScore;
      if (sortBy === 'balance_desc') return b.outstandingBalance - a.outstandingBalance;
      if (sortBy === 'overdue_desc') return b.daysOverdue - a.daysOverdue;
      return a.name.localeCompare(b.name);
    });
  }, [borrowers, searchQuery, riskFilter, agentFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Borrower Directory
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Synthetic demo portfolio ({borrowers.length} accounts). Select a borrower for full risk explanation and repayment history.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900">
          <Users className="h-4 w-4 text-teal-600" />
          Showing {filtered.length} of {borrowers.length} accounts
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, city, or loan type..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5" />
            Filters:
          </div>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 focus:border-teal-500 focus:outline-none"
          >
            <option value="All">All Risk Tiers</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>

          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 focus:border-teal-500 focus:outline-none"
          >
            <option value="All">All Agents</option>
            {uniqueAgents.map((agent) => (
              <option key={agent} value={agent}>
                {agent}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 focus:border-teal-500 focus:outline-none"
          >
            <option value="score_desc">Sort: Priority Score</option>
            <option value="balance_desc">Sort: Outstanding Balance</option>
            <option value="overdue_desc">Sort: Days Overdue</option>
            <option value="name_asc">Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Borrower</th>
                <th className="px-5 py-3.5">Loan Product</th>
                <th className="px-5 py-3.5">Outstanding</th>
                <th className="px-5 py-3.5">Overdue</th>
                <th className="px-5 py-3.5">Priority Score</th>
                <th className="px-5 py-3.5">Risk Level</th>
                <th className="px-5 py-3.5">Assigned Agent</th>
                <th className="px-5 py-3.5 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => navigate(`/borrowers/${b.id}`)}
                  className="cursor-pointer transition-colors hover:bg-ice-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="font-semibold text-navy-900">{b.name}</div>
                    <div className="text-xs text-slate-500">
                      {b.id} · {b.city}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-slate-800">{b.loanType}</div>
                    <div className="text-xs text-slate-400">{b.occupation}</div>
                  </td>
                  <td className="px-5 py-4 font-semibold text-navy-900 tabular-nums">
                    {formatCurrency(b.outstandingBalance)}
                  </td>
                  <td className="px-5 py-4 text-slate-700 tabular-nums">
                    {b.daysOverdue} days
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-navy-900 tabular-nums">
                        {b.prioritizationScore}
                      </span>
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            b.riskLevel === 'High'
                              ? 'bg-rose-500'
                              : b.riskLevel === 'Medium'
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${b.prioritizationScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <RiskBadge level={b.riskLevel} />
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-slate-600">
                    {b.assignedAgent}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                      View
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-sm text-slate-500">
                    No borrowers match your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
