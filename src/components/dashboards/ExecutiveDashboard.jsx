import {
  ArrowUpRight,
  Award,
  HeartHandshake,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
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
import { MONTHLY_TRENDS } from '../../data/mockData';
import { StatCard } from '../StatCard';

const RISK_COLORS = {
  High: '#e11d48',
  Medium: '#d97706',
  Low: '#059669',
};

export function ExecutiveDashboard() {
  const { borrowers, recommendations } = useApp();
  const navigate = useNavigate();

  const totalPortfolio = borrowers.reduce((sum, b) => sum + b.originalAmount, 0);
  const totalOutstanding = borrowers.reduce((sum, b) => sum + b.outstandingBalance, 0);
  const approvedRecs = recommendations.filter(
    (r) => r.reviewStatus === 'Approved' || r.reviewStatus === 'Edited'
  ).length;

  const riskDistribution = ['High', 'Medium', 'Low'].map((level) => ({
    name: `${level} Risk`,
    level,
    value: borrowers.filter((b) => b.riskLevel === level).length,
    balance: borrowers
      .filter((b) => b.riskLevel === level)
      .reduce((s, b) => s + b.outstandingBalance, 0),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Executive Portfolio Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Strategic visibility into ethical recovery performance, repayment trends, and wellness outcomes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/analytics')}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
        >
          Deep-Dive Analytics
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Portfolio KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Active Portfolio Principal"
          value={formatCurrency(totalPortfolio)}
          subtitle={`${borrowers.length} synthetic accounts`}
          icon={IndianRupee}
          accent="navy"
        />
        <StatCard
          title="Remaining Outstanding"
          value={formatCurrency(totalOutstanding)}
          subtitle="36.2% of original principal"
          trend="-8.4% QoQ"
          icon={TrendingUp}
          accent="teal"
        />
        <StatCard
          title="Dec Recovery Rate"
          value="86%"
          subtitle="Restructuring adoption: 39%"
          trend="+8% vs Jul"
          icon={Award}
          accent="emerald"
        />
        <StatCard
          title="Ethical Compliance"
          value="100%"
          subtitle={`${approvedRecs} AI plans human-approved`}
          icon={ShieldCheck}
          accent="teal"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4">
            <h2 className="font-display text-lg font-bold text-navy-900">
              Monthly Repayment & Recovery Trends
            </h2>
            <p className="text-xs text-slate-500">
              Monthly recovered amounts (₹) alongside ethical recovery target
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_TRENDS}>
                <defs>
                  <linearGradient id="recGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                  tick={{ fontSize: 12, fill: '#475569' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v) => [formatCurrency(v), '']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                />
                <Area
                  type="monotone"
                  dataKey="recovered"
                  name="Recovered"
                  stroke="#0d9488"
                  strokeWidth={2.5}
                  fill="url(#recGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="target"
                  name="Target"
                  stroke="#64748b"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <h2 className="font-display text-lg font-bold text-navy-900">
            Portfolio Risk Exposure
          </h2>
          <p className="text-xs text-slate-500">Outstanding balance by risk tier</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  dataKey="balance"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={76}
                  paddingAngle={4}
                >
                  {riskDistribution.map((entry) => (
                    <Cell key={entry.level} fill={RISK_COLORS[entry.level]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2.5">
            {riskDistribution.map((r) => (
              <div key={r.level} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: RISK_COLORS[r.level] }}
                  />
                  {r.name} ({r.value})
                </span>
                <span className="font-bold text-navy-900 tabular-nums">
                  {formatCurrency(r.balance)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business Insights */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-teal-600" />
          <h2 className="font-display text-lg font-bold text-navy-900">
            Strategic Business Insights
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              Restructuring Lift
            </p>
            <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
              +23% Higher Cure Rate
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Borrowers offered step-down EMIs or due-date alignment cured within 45 days more
              frequently than standard reminder cohorts.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-800">
              Channel Preference
            </p>
            <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
              81% Portal Self-Serve
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Digital hardship submission and UPI autopay re-linking reduced agent call load
              by 31% in early-stage (Low Risk) accounts.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Zero-Coercion Governance
            </p>
            <p className="mt-1.5 font-display text-xl font-bold text-navy-900">
              100% Audit Traceability
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Every AI-suggested communication is gated behind human-in-the-loop review and
              explainable prioritization factors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
