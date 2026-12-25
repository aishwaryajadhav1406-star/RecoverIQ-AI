import {
  Activity,
  BarChart3,
  Bot,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/borrowers', label: 'Borrowers', icon: Users },
  { to: '/risk-prioritization', label: 'Risk Prioritization', icon: SlidersHorizontal },
  { to: '/ai-recommendations', label: 'AI Recommendations', icon: Bot },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/activity-history', label: 'Activity History', icon: Activity },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ mobileOpen, onClose }) {
  const navContent = (
    <div className="flex h-full flex-col bg-navy-950 text-white">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-teal-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              RecoverIQ-AI
            </span>
            <p className="text-[11px] font-medium text-teal-300/90">
              Ethical Recovery OS
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/10 text-teal-300 shadow-xs ring-1 ring-teal-400/30'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Ethical AI Notice */}
      <div className="m-3 rounded-xl border border-teal-500/20 bg-navy-900/90 p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Human-in-the-Loop Active
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
          Synthetic demo environment. All AI recommendations require human review before outreach.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-50 w-68 max-w-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
