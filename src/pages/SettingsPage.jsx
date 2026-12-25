import { CheckCircle2, ShieldCheck, Sliders, UserCog } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/useApp';

export function SettingsPage() {
  const { auth, switchRole, settings, setSettings } = useApp();
  const [saved, setSaved] = useState(false);

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Platform Settings & Ethical Guardrails
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure human-in-the-loop controls, contact limits, and demo role preferences.
          </p>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1.5 self-start rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-4 w-4" />
            Preferences updated locally
          </span>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ethical AI Guardrails */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-navy-900">
                Ethical AI Guardrails
              </h2>
              <p className="text-xs text-slate-500">
                Safeguards ensuring respectful, transparent borrower interactions
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                key: 'humanReviewRequired',
                title: 'Require Human Review for AI Drafts',
                desc: 'Block automated sending until an agent or manager approves the recommendation.',
              },
              {
                key: 'quietHoursEnabled',
                title: 'Enforce Quiet Hours (8 PM – 8 AM)',
                desc: 'Automatically defer outreach notifications outside respectful hours.',
              },
              {
                key: 'empathyFilterStrict',
                title: 'Strict Non-Coercive Tone Filter',
                desc: 'Screen all message drafts for supportive, solution-oriented phrasing.',
              },
              {
                key: 'autoWaiveFirstLateFee',
                title: 'Suggest First-Time Hardship Fee Waiver',
                desc: 'Highlight fee-waiver eligibility for borrowers with verified hardships.',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-navy-900">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings[item.key]}
                  onClick={() => toggleSetting(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    settings[item.key] ? 'bg-teal-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                      settings[item.key] ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}

            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Max Proactive Contacts per Week
                  </p>
                  <p className="text-xs text-slate-500">
                    Prevents borrower fatigue across all channels
                  </p>
                </div>
                <select
                  value={settings.maxWeeklyContacts}
                  onChange={(e) => {
                    setSettings((p) => ({
                      ...p,
                      maxWeeklyContacts: Number(e.target.value),
                    }));
                    setSaved(true);
                    setTimeout(() => setSaved(false), 2000);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-navy-900"
                >
                  <option value={1}>1 / week</option>
                  <option value={2}>2 / week</option>
                  <option value={3}>3 / week</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Role & Environment Info */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-navy-900">
                <UserCog className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Active Demo Persona
                </h2>
                <p className="text-xs text-slate-500">
                  Switch between Agent, Manager, and Executive views anytime
                </p>
              </div>
            </div>

            <div className="grid gap-2.5">
              {['Agent', 'Manager', 'Executive'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    switchRole(r);
                    setSaved(true);
                    setTimeout(() => setSaved(false), 2000);
                  }}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                    auth.role === r
                      ? 'border-teal-500 bg-teal-50/60 ring-2 ring-teal-500/15'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-bold text-navy-900">{r} View</span>
                  {auth.role === r && (
                    <span className="rounded-full bg-teal-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Active
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
              <Sliders className="h-4 w-4 text-teal-600" />
              Sandbox Demo Notice
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              All borrower profiles, balances, prioritization scores, and AI recommendations in
              this application are 100% synthetic demo data stored in local React state. No real
              financial institutions, credit bureaus, or payment gateways are connected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
