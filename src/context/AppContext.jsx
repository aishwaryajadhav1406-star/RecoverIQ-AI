import { useMemo, useState } from 'react';
import {
  AGENTS,
  BORROWERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RECOMMENDATIONS,
} from '../data/mockData';
import { AppContext } from './useApp';

const ROLE_PROFILES = {
  Agent: {
    name: 'Ananya Sharma',
    title: 'Senior Recovery Wellness Specialist',
    email: 'ananya.sharma@recoveriq-demo.ai',
    initials: 'AS',
  },
  Manager: {
    name: 'Siddharth Verma',
    title: 'Portfolio Operations Manager',
    email: 'siddharth.verma@recoveriq-demo.ai',
    initials: 'SV',
  },
  Executive: {
    name: 'Dr. Kavita Krishnan',
    title: 'Chief Risk & Wellness Officer',
    email: 'kavita.krishnan@recoveriq-demo.ai',
    initials: 'KK',
  },
};

export function AppProvider({ children }) {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: 'Agent',
    ...ROLE_PROFILES.Agent,
  });

  const [borrowers, setBorrowers] = useState(BORROWERS);
  const [recommendations, setRecommendations] = useState(INITIAL_RECOMMENDATIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState({
    humanReviewRequired: true,
    quietHoursEnabled: true,
    maxWeeklyContacts: 2,
    empathyFilterStrict: true,
    autoWaiveFirstLateFee: true,
  });

  const login = (role = 'Agent', customEmail) => {
    const profile = ROLE_PROFILES[role] || ROLE_PROFILES.Agent;
    setAuth({
      isAuthenticated: true,
      role,
      ...profile,
      email: customEmail?.trim() ? customEmail.trim() : profile.email,
    });
  };

  const logout = () => {
    setAuth((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const switchRole = (role) => {
    const profile = ROLE_PROFILES[role] || ROLE_PROFILES.Agent;
    setAuth((prev) => ({
      ...prev,
      role,
      ...profile,
    }));
  };

  const addFollowUp = (borrowerId, { type, note, outcome, nextFollowUpDate }) => {
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const newEntry = {
      id: `ACT-${Date.now()}`,
      date: timestamp,
      type,
      actor: auth.name,
      note,
      outcome,
    };

    setBorrowers((prev) =>
      prev.map((b) =>
        b.id === borrowerId
          ? {
              ...b,
              nextFollowUpDate: nextFollowUpDate || b.nextFollowUpDate,
              followUpDue: false,
              activityLog: [newEntry, ...b.activityLog],
            }
          : b
      )
    );
  };

  const updateRecommendationStatus = (recId, status, editedMessage) => {
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    let targetBorrowerId = null;
    let targetAction = '';

    setRecommendations((prev) =>
      prev.map((rec) => {
        if (rec.id !== recId) return rec;
        targetBorrowerId = rec.borrowerId;
        targetAction = rec.suggestedAction;
        return {
          ...rec,
          reviewStatus: status,
          reviewedBy: auth.name,
          updatedAt: timestamp,
          messagePreview: editedMessage !== undefined ? editedMessage : rec.messagePreview,
        };
      })
    );

    if (targetBorrowerId && (status === 'Approved' || status === 'Edited')) {
      const logEntry = {
        id: `ACT-${Date.now()}`,
        date: timestamp,
        type: 'AI Recommendation Approved',
        actor: auth.name,
        note: `Reviewed & ${status.toLowerCase()} outreach: "${targetAction}"`,
        outcome: 'Queued for Respectful Outreach',
      };
      setBorrowers((prev) =>
        prev.map((b) =>
          b.id === targetBorrowerId
            ? { ...b, activityLog: [logEntry, ...b.activityLog] }
            : b
        )
      );
    }
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const allActivities = useMemo(() => {
    return borrowers
      .flatMap((b) =>
        b.activityLog.map((act) => ({
          ...act,
          borrowerId: b.id,
          borrowerName: b.name,
          riskLevel: b.riskLevel,
        }))
      )
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [borrowers]);

  const value = {
    auth,
    login,
    logout,
    switchRole,
    borrowers,
    agents: AGENTS,
    recommendations,
    updateRecommendationStatus,
    addFollowUp,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    searchQuery,
    setSearchQuery,
    allActivities,
    settings,
    setSettings,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
