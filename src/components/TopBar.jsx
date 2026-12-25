import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/useApp';

const ROLES = ['Agent', 'Manager', 'Executive'];

export function TopBar({ onOpenMobileNav }) {
  const {
    auth,
    switchRole,
    logout,
    searchQuery,
    setSearchQuery,
    borrowers,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const quickMatches = searchQuery.trim()
    ? borrowers
        .filter(
          (b) =>
            b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.loanType.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSelectBorrower = (id) => {
    setShowSearchDropdown(false);
    navigate(`/borrowers/${id}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSearchDropdown(false);
    navigate('/borrowers');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Menu + Search */}
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileNav}
          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setShowSearchDropdown(true)}
            onBlur={() => setTimeout(() => setShowSearchDropdown(false), 180)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchDropdown(true);
            }}
            placeholder="Search borrowers by name, ID, or loan type..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2 pr-4 pl-10 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
          />

          {showSearchDropdown && quickMatches.length > 0 && (
            <div className="absolute right-0 left-0 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="border-b border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Matching Borrowers
              </div>
              {quickMatches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onMouseDown={() => handleSelectBorrower(b.id)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-ice-50"
                >
                  <div>
                    <p className="font-semibold text-navy-900">{b.name}</p>
                    <p className="text-xs text-slate-500">
                      {b.id} · {b.loanType}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      b.riskLevel === 'High'
                        ? 'bg-rose-50 text-rose-700'
                        : b.riskLevel === 'Medium'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {b.riskLevel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </form>
      </div>

      {/* Right: Role Switcher, Notifications, Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Role Indicator & Quick Switch */}
        <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 md:flex">
          {ROLES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                switchRole(r);
                navigate('/dashboard');
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                auth.role === r
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifs((v) => !v);
              setShowProfile(false);
            }}
            className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900"
            aria-label="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <span className="text-sm font-bold text-navy-900">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-teal-600 hover:text-teal-700"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      markNotificationRead(n.id);
                      setShowNotifs(false);
                      navigate(n.link);
                    }}
                    className={`w-full px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                      !n.read ? 'bg-ice-50/70' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-navy-900">{n.title}</p>
                      {!n.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-500" />}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{n.description}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{n.time}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfile((v) => !v);
              setShowNotifs(false);
            }}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white py-1.5 pr-2.5 pl-1.5 transition-colors hover:bg-slate-50"
          >
            <div className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-gradient-to-br from-navy-800 to-teal-700 text-xs font-bold text-white">
              {auth.initials}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-none text-navy-900">
                {auth.name}
              </p>
              <p className="mt-0.5 text-[11px] leading-none text-teal-700">
                {auth.role} View
              </p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="text-sm font-bold text-navy-900">{auth.name}</p>
                <p className="text-xs text-slate-500">{auth.title}</p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
                  <UserCheck className="h-3 w-3" />
                  Role: {auth.role}
                </span>
              </div>
              <div className="border-b border-slate-100 p-2 md:hidden">
                <p className="px-2 py-1 text-[11px] font-semibold uppercase text-slate-400">
                  Switch Demo Role
                </p>
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      switchRole(r);
                      setShowProfile(false);
                      navigate('/dashboard');
                    }}
                    className={`w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold ${
                      auth.role === r ? 'bg-navy-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="p-2">
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out of Demo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
