import {
  Bot,
  Check,
  Clock,
  Edit3,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { RiskBadge, StatusBadge } from '../components/RiskBadge';
import { useApp } from '../context/useApp';

export function AIRecommendationsPage() {
  const { recommendations, updateRecommendationStatus } = useApp();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('All');
  const [editingRec, setEditingRec] = useState(null);
  const [draftMessage, setDraftMessage] = useState('');

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return recommendations;
    return recommendations.filter((r) => r.reviewStatus === statusFilter);
  }, [recommendations, statusFilter]);

  const pendingCount = recommendations.filter(
    (r) => r.reviewStatus === 'Pending Review'
  ).length;

  const openEditModal = (rec) => {
    setEditingRec(rec);
    setDraftMessage(rec.messagePreview);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingRec || !draftMessage.trim()) return;
    updateRecommendationStatus(editingRec.id, 'Edited', draftMessage.trim());
    setEditingRec(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-navy-900">
              AI Recovery Recommendations
            </h1>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
              {pendingCount} Pending Review
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Respectful communication and repayment-support suggestions awaiting human approval.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
          {['All', 'Pending Review', 'Approved', 'Edited', 'Deferred'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Ethical Guardrail Banner */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-navy-900">
            Human-in-the-Loop & Empathy Guardrails Enabled
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
            RecoverIQ-AI never sends messages or alters borrower terms automatically. Every draft
            is screened to exclude threatening or coercive language and requires explicit human
            review before outreach.
          </p>
        </div>
      </div>

      {/* Recommendation Cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((rec) => (
          <div
            key={rec.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
          >
            <div>
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate(`/borrowers/${rec.borrowerId}`)}
                      className="font-display text-lg font-bold text-navy-900 hover:text-teal-700"
                    >
                      {rec.borrowerName}
                    </button>
                    <RiskBadge level={rec.riskLevel} />
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {rec.borrowerId} · Priority Score {rec.prioritizationScore}/100
                  </p>
                </div>
                <StatusBadge status={rec.reviewStatus} />
              </div>

              {/* Factors */}
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Contributing Factors
                </p>
                <ul className="mt-1.5 space-y-1">
                  {rec.factors.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested Action */}
              <div className="mt-4 rounded-xl border border-teal-100 bg-teal-50/50 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
                  <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                  Suggested Support Action
                </div>
                <p className="mt-1 text-sm font-semibold text-navy-900">
                  {rec.suggestedAction}
                </p>
              </div>

              {/* Respectful Message Draft */}
              <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <HeartHandshake className="h-3.5 w-3.5 text-emerald-600" />
                    Respectful Outreach Draft
                  </span>
                  <span>Tone: Supportive</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 italic">
                  “{rec.messagePreview}”
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="text-[11px] text-slate-400">
                {rec.reviewedBy
                  ? `Reviewed by ${rec.reviewedBy} · ${rec.updatedAt}`
                  : `Generated ${rec.updatedAt}`}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateRecommendationStatus(rec.id, 'Deferred')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                >
                  <Clock className="h-3.5 w-3.5" />
                  Defer
                </button>
                <button
                  type="button"
                  onClick={() => openEditModal(rec)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-50"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Draft
                </button>
                <button
                  type="button"
                  onClick={() => updateRecommendationStatus(rec.id, 'Approved')}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <Bot className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-semibold text-navy-900">
            No recommendations in "{statusFilter}"
          </p>
        </div>
      )}

      {/* Edit Draft Modal */}
      <Modal
        isOpen={Boolean(editingRec)}
        onClose={() => setEditingRec(null)}
        title={`Edit Outreach Draft · ${editingRec?.borrowerName || ''}`}
        subtitle="Customize the message while maintaining supportive, non-coercive language."
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <textarea
            rows={5}
            required
            value={draftMessage}
            onChange={(e) => setDraftMessage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingRec(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Save & Approve
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
