import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Info,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Modal } from '../components/Modal';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/useApp';
import { formatCurrency } from '../utils/formatters';

export function BorrowerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { borrowers, addFollowUp } = useApp();

  const borrower = borrowers.find((b) => b.id === id);

  const [isLogOpen, setIsLogOpen] = useState(false);
  const [logType, setLogType] = useState('Supportive Call');
  const [logOutcome, setLogOutcome] = useState('Plan Discussed');
  const [logNote, setLogNote] = useState('');
  const [nextDate, setNextDate] = useState('2026-12-30');
  const [savedBanner, setSavedBanner] = useState(false);

  if (!borrower) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="font-display text-xl font-bold text-navy-900">
          Borrower Not Found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          The requested synthetic borrower record ({id}) could not be found.
        </p>
        <button
          type="button"
          onClick={() => navigate('/borrowers')}
          className="mt-4 rounded-xl bg-navy-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Borrowers
        </button>
      </div>
    );
  }

  const handleSaveFollowUp = (e) => {
    e.preventDefault();
    if (!logNote.trim()) return;
    addFollowUp(borrower.id, {
      type: logType,
      note: logNote.trim(),
      outcome: logOutcome,
      nextFollowUpDate: nextDate,
    });
    setLogNote('');
    setIsLogOpen(false);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="flex items-center gap-3">
          {savedBanner && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              Follow-up logged to history
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsLogOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Log Follow-Up
          </button>
        </div>
      </div>

      {/* Borrower Profile Header Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold text-navy-900">
                {borrower.name}
              </h1>
              <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                {borrower.id}
              </span>
              <RiskBadge level={borrower.riskLevel} />
            </div>
            <p className="text-sm font-medium text-slate-600">
              {borrower.occupation} · {borrower.loanType}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {borrower.city}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {borrower.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                {borrower.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                Next Follow-up: {borrower.nextFollowUpDate}
              </span>
            </div>
          </div>

          {/* Key Financial Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:shrink-0">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">
                Outstanding
              </p>
              <p className="mt-1 font-display text-xl font-bold text-navy-900 tabular-nums">
                {formatCurrency(borrower.outstandingBalance)}
              </p>
              <p className="text-[11px] text-slate-400">
                EMI {formatCurrency(borrower.monthlyInstallment)}/mo
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase text-slate-500">
                Days Overdue
              </p>
              <p className="mt-1 font-display text-xl font-bold text-rose-700 tabular-nums">
                {borrower.daysOverdue} days
              </p>
              <p className="text-[11px] text-slate-400">{borrower.hardshipFlag}</p>
            </div>
            <div className="col-span-2 rounded-xl border border-teal-200 bg-teal-50/60 px-4 py-3 sm:col-span-1">
              <p className="text-[11px] font-semibold uppercase text-teal-800">
                Priority Score
              </p>
              <p className="mt-1 font-display text-xl font-bold text-navy-900 tabular-nums">
                {borrower.prioritizationScore}/100
              </p>
              <p className="text-[11px] text-teal-700">Outreach order only</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Explainable Risk + Suggested Recovery Action */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Contributing Risk Factors */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Contributing Risk Factors
              </h2>
              <p className="text-xs text-slate-500">
                Explainable signals behind the 0–100 prioritization score
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-ice-100 px-2.5 py-1 text-[11px] font-semibold text-navy-800">
              <Info className="h-3.5 w-3.5" />
              Not Default Probability
            </span>
          </div>

          <div className="space-y-3">
            {borrower.riskFactors.map((rf, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-navy-900">
                    {rf.factor}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                      rf.impact.startsWith('-')
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {rf.impact}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{rf.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Recovery Action & Repayment History */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/80 to-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800">
              <Sparkles className="h-4 w-4 text-teal-600" />
              Suggested Ethical Recovery Action
            </div>
            <p className="mt-2.5 text-base font-semibold text-navy-900">
              {borrower.suggestedAction}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-teal-100 pt-3 text-xs text-slate-600">
              <span>Preferred Channel: {borrower.preferredChannel}</span>
              <button
                type="button"
                onClick={() => navigate('/ai-recommendations')}
                className="font-semibold text-teal-700 hover:text-teal-800"
              >
                Review AI Message Draft →
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <h2 className="font-display text-lg font-bold text-navy-900">
              6-Month Repayment History
            </h2>
            <p className="mb-4 text-xs text-slate-500">
              Scheduled installment vs actual payment (₹)
            </p>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={borrower.repaymentHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                  <Bar dataKey="due" name="Due" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="paid" name="Paid" fill="#0d9488" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up Activity History */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-navy-900">
              Follow-Up Activity History
            </h2>
            <p className="text-xs text-slate-500">
              Chronological record of empathetic outreach and borrower responses
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsLogOpen(true)}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800"
          >
            + Add Entry
          </button>
        </div>

        <div className="space-y-3">
          {borrower.activityLog.map((act) => (
            <div
              key={act.id}
              className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-navy-900">{act.type}</span>
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                    {act.outcome}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{act.note}</p>
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <p className="text-xs font-semibold text-slate-700">{act.actor}</p>
                <p className="text-[11px] text-slate-400">{act.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Log Follow-up Modal */}
      <Modal
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        title={`Log Follow-Up · ${borrower.name}`}
        subtitle="Record a respectful outreach touchpoint or restructuring update."
      >
        <form onSubmit={handleSaveFollowUp} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Channel / Type
              </label>
              <select
                value={logType}
                onChange={(e) => setLogType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-navy-900 focus:border-teal-500 focus:outline-none"
              >
                <option>Supportive Call</option>
                <option>WhatsApp Check-in</option>
                <option>Email Guidance</option>
                <option>Portal Message</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Outcome
              </label>
              <select
                value={logOutcome}
                onChange={(e) => setLogOutcome(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-navy-900 focus:border-teal-500 focus:outline-none"
              >
                <option>Plan Discussed</option>
                <option>Promise to Pay</option>
                <option>Requested Restructuring</option>
                <option>Callback Scheduled</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Next Follow-Up Date
            </label>
            <input
              type="date"
              value={nextDate}
              onChange={(e) => setNextDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-navy-900 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Notes
            </label>
            <textarea
              required
              rows={3}
              value={logNote}
              onChange={(e) => setLogNote(e.target.value)}
              placeholder="Summarize borrower context, hardship details, or agreed next steps..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsLogOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Save Follow-Up
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
