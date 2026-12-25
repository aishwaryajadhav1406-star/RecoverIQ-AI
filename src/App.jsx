import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import { ActivityHistoryPage } from './pages/ActivityHistoryPage';
import { AIRecommendationsPage } from './pages/AIRecommendationsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { BorrowerDetailPage } from './pages/BorrowerDetailPage';
import { BorrowersPage } from './pages/BorrowersPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { RiskPrioritizationPage } from './pages/RiskPrioritizationPage';
import { SettingsPage } from './pages/SettingsPage';

function ProtectedRoutes() {
  const { auth } = useApp();

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <AppLayout />;
}

function AppRoutes() {
  const { auth } = useApp();

  return (
    <Routes>
      <Route
        path="/login"
        element={auth.isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      <Route element={<ProtectedRoutes />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/borrowers" element={<BorrowersPage />} />
        <Route path="/borrowers/:id" element={<BorrowerDetailPage />} />
        <Route path="/risk-prioritization" element={<RiskPrioritizationPage />} />
        <Route path="/ai-recommendations" element={<AIRecommendationsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/activity-history" element={<ActivityHistoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to={auth.isAuthenticated ? '/dashboard' : '/login'} replace />}
      />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
