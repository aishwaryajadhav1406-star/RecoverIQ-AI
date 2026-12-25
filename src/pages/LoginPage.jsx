import {
  ArrowRight,
  Briefcase,
  HeartHandshake,
  Lock,
  Mail,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';

const DEMO_ROLES = [
  {
    role: 'Agent',
    title: 'Recovery Wellness Agent',
    desc: 'Manage assigned borrowers, log empathetic check-ins, and review AI outreach drafts.',
    icon: UserCheck,
  },
  {
    role: 'Manager',
    title: 'Portfolio Operations Manager',
    desc: 'Monitor team recovery metrics, agent performance, and high-priority risk distribution.',
    icon: Briefcase,
  },
  {
    role: 'Executive',
    title: 'Chief Risk & Wellness Officer',
    desc: 'Track portfolio-wide repayment trends, restructuring adoption, and ethical KPIs.',
    icon: TrendingUp,
  },
];

export function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState('Agent');
  const [email, setEmail] = useState('ananya.sharma@recoveriq-demo.ai');
  const [password, setPassword] = useState('demo-passcode-2026');

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    const defaultEmails = {
      Agent: 'ananya.sharma@recoveriq-demo.ai',
      Manager: 'siddharth.verma@recoveriq-demo.ai',
      Executive: 'kavita.krishnan@recoveriq-demo.ai',
    };
    setEmail(defaultEmails[role]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(selectedRole, email);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen bg-navy-950">
      {/* Left Brand Panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 p-12 text-white lg:flex">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-teal-500/25">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight">RecoverIQ-AI</h1>
            <p className="text-xs font-medium text-teal-300">
              Ethical Debt Recovery & Financial Wellness Platform
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-semibold text-teal-300">
            <HeartHandshake className="h-4 w-4" />
            Empathy-First Credit Resolution
          </div>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight">
            Resolve overdue portfolios with intelligence, dignity, and transparency.
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            RecoverIQ-AI prioritizes outreach using explainable risk signals and generates
            supportive, human-reviewed repayment plans—never coercive messaging.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <p className="font-display text-2xl font-bold text-teal-300">86%</p>
              <p className="mt-1 text-xs text-slate-300">Resolution Rate</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <p className="font-display text-2xl font-bold text-emerald-300">100%</p>
              <p className="mt-1 text-xs text-slate-300">Human Reviewed AI</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
              <p className="font-display text-2xl font-bold text-white">0</p>
              <p className="mt-1 text-xs text-slate-300">Coercive Nudges</p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          Hackathon Prototype · Synthetic Demo Data Only · No Live Banking Connections
        </p>
      </div>

      {/* Right Login Form */}
      <div className="flex flex-1 items-center justify-center bg-ice-50 p-6 sm:p-10">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-navy-950/5">
          {/* Mobile Logo */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-navy-900">RecoverIQ-AI</h1>
              <p className="text-xs text-teal-700">Ethical Debt Recovery Platform</p>
            </div>
          </div>

          <div className="mb-6">
            <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
              Demo Login · Synthetic Data Environment
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-navy-900">
              Sign in to Workspace
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select a demo role below to explore tailored workflows.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Demo Role Selection */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Demo Role
              </label>
              <div className="grid gap-2.5">
                {DEMO_ROLES.map(({ role, title, desc, icon: Icon }) => {
                  const active = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSelect(role)}
                      className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                        active
                          ? 'border-teal-500 bg-teal-50/60 ring-2 ring-teal-500/15'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          active ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-navy-900">{role}</span>
                          {active && (
                            <span className="text-[11px] font-semibold text-teal-700">
                              Selected
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-slate-600">{title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400">{desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Email & Password */}
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Demo Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Demo Passcode
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-navy-900/15 transition-all hover:bg-navy-800 active:scale-[0.99]"
            >
              Enter {selectedRole} Dashboard
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
