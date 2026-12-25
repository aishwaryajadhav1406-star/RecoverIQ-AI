import {
  ArrowUpRight,
  CheckCircle2,
  IndianRupee,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/useApp';
import { formatCurrency } from '../../utils/formatters';
import { RiskBadge } from '../RiskBadge';
import { StatCard } from '../StatCard';

const RISK_COLORS = {
  High: '#e11d48',
  Medium: '#d97706',
  Low: '#059669',
};

export function ManagerDashboard() {
  const { borrowers, agents } = useApp();
  const navigate = useNavigate();

  const totalAccounts = borrowers.length;
  const totalOutstanding = borrowers.reduce((sum, b) => sum + b.outstandingBalance, 0);
  const totalRecovered = agents.reduce((sum, a) => sum + a.recoveredThisMonth, 0);
  const avgResolution = Math.round(
    agents.reduce((sum, a) => sum + a.resolutionRate, 0) / agents.length
  );

  const riskDistribution = ['High', 'Medium', 'Low'].map((level) => ({
    name: `${level} Risk`,
    level,
    value: borrowers.filter((b) => b.riskLevel === level).length,
  }));

  const agentChartData = agents.map((a) => ({
    name: a.name.split(' ')[0],
    recovered: Math.round(a.recoveredThisMonth / 1000),
    target: Math.round(a.targetAmount / 1000),
    empathyScore: a.empathyScore,
  }));

  const highPriorityAccounts = borrowers
    .filter((b) => b.riskLevel === 'High')
    .sort((a, b) => b.prioritizationScore - a.prioritizationScore);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Manager Operations Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Team recovery performance, ethical compliance scores, and high-priority escalation queue.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/risk-prioritization')}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800"
        >
          Open Risk Prioritization
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Accounts"
          value={totalAccounts}
          subtitle="Active portfolio borrowers"
          icon={Users}
          accent="navy"
        />
        <StatCard
          title="Outstanding Amount"
          value={formatCurrency(totalOutstanding)}
          subtitle="Across all risk tiers"
          icon={IndianRupee}
          accent="teal"
        />
        <StatCard
          title="Monthly Recovered"
          value={formatCurrency(totalRecovered)}
          subtitle="Via supportive plans"
          trend="+11.4% vs last mo"
          icon={TrendingUp}
          accent="emerald"
        />
        <StatCard
          title="Avg Resolution Rate"
          value={`${avgResolution}%`}
          subtitle="96% avg empathy score"
          icon={CheckCircle2}
          accent="teal"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Agent Performance Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Agent Recovery Performance (₹ Thousands)
              </h2>
              <p className="text-xs text-slate-500">
                Recovered vs monthly target across recovery specialists
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentChartData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(value) => [`₹${value}k`, '']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Bar dataKey="recovered" name="Recovered" fill="#0d9488" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <h2 className="font-display text-lg font-bold text-navy-900">
            Risk Distribution
          </h2>
          <p className="text-xs text-slate-500">Accounts by prioritization tier</p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {riskDistribution.map((entry) => (
                    <Cell key={entry.level} fill={RISK_COLORS[entry.level]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {riskDistribution.map((item) => (
              <div key={item.level} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: RISK_COLORS[item.level] }}
                  />
                  {item.name}
                </span>
                <span className="font-bold text-navy-900 tabular-nums">{item.value} accounts</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* High-Priority Account List */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-display text-lg font-bold text-navy-900">
              High-Priority Accounts Queue
            </h2>
            <p className="text-xs text-slate-500">
              Sorted by illustrative prioritization score (0–100) for supportive intervention
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/borrowers')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800"
          >
            View All Borrowers
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">Borrower</th>
                <th className="px-5 py-3">Assigned Agent</th>
                <th className="px-5 py-3">Outstanding</th>
                <th className="px-5 py-3">Overdue</th>
                <th className="px-5 py-3">Priority Score</th>
                <th className="px-5 py-3">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {highPriorityAccounts.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => navigate(`/borrowers/${b.id}`)}
                  className="cursor-pointer transition-colors hover:bg-ice-50/70"
                >
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-navy-900">{b.name}</div>
                    <div className="text-xs text-slate-500">{b.hardshipFlag}</div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{b.assignedAgent}</td>
                  <td className="px-5 py-3.5 font-semibold text-navy-900 tabular-nums">
                    {formatCurrency(b.outstandingBalance)}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 tabular-nums">
                    {b.daysOverdue} days
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="font-bold text-rose-700 tabular-nums">
                      {b.prioritizationScore}/100
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <RiskBadge level={b.riskLevel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
