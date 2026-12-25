import { Award, BarChart3, HeartHandshake, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { StatCard } from '../components/StatCard';
import { useApp } from '../context/useApp';
import { CHANNEL_PERFORMANCE, MONTHLY_TRENDS } from '../data/mockData';

export function AnalyticsPage() {
  const { borrowers } = useApp();

  const overdueBuckets = [
    {
      bucket: '1–15 Days',
      count: borrowers.filter((b) => b.daysOverdue <= 15).length,
    },
    {
      bucket: '16–30 Days',
      count: borrowers.filter((b) => b.daysOverdue > 15 && b.daysOverdue <= 30).length,
    },
    {
      bucket: '31–45 Days',
      count: borrowers.filter((b) => b.daysOverdue > 30 && b.daysOverdue <= 45).length,
    },
    {
      bucket: '46+ Days',
      count: borrowers.filter((b) => b.daysOverdue > 45).length,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy-900">
          Portfolio Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Ethical recovery effectiveness, channel engagement, and delinquency aging distribution.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="6-Mo Recovery Lift"
          value="+8.0%"
          subtitle="78% (Jul) → 86% (Dec)"
          icon={TrendingUp}
          accent="emerald"
        />
        <StatCard
          title="Restructuring Adoption"
          value="39%"
          subtitle="Voluntary wellness plans"
          icon={HeartHandshake}
          accent="teal"
        />
        <StatCard
          title="Top Channel"
          value="Portal Self-Serve"
          subtitle="81% resolution success"
          icon={Award}
          accent="navy"
        />
        <StatCard
          title="Avg Empathy Score"
          value="96 / 100"
          subtitle="Across all 3 active agents"
          icon={BarChart3}
          accent="teal"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recovery Rate vs Restructuring */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-navy-900">
            Recovery Rate vs. Restructuring Adoption (%)
          </h2>
          <p className="mb-4 text-xs text-slate-500">
            Correlation between supportive plan offers and monthly recovery rate
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Line
                  type="monotone"
                  dataKey="recoveryRate"
                  name="Recovery Rate"
                  stroke="#0d9488"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="restructuringRate"
                  name="Restructuring Adoption"
                  stroke="#1a3b6b"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Performance */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-navy-900">
            Outreach Channel Success Rate (%)
          </h2>
          <p className="mb-4 text-xs text-slate-500">
            Positive borrower resolution by communication channel
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHANNEL_PERFORMANCE} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="channel" type="category" width={120} tick={{ fontSize: 12, fill: '#0f172a' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Bar dataKey="successRate" name="Success Rate" fill="#0d9488" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Delinquency Buckets */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <h2 className="font-display text-lg font-bold text-navy-900">
          Overdue Aging Distribution
        </h2>
        <p className="mb-4 text-xs text-slate-500">
          Number of synthetic accounts by days past due bucket
        </p>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overdueBuckets}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="bucket" tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="count" name="Accounts" fill="#1a3b6b" radius={[6, 6, 0, 0]} barSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
