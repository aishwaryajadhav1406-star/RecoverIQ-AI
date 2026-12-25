import { AgentDashboard } from '../components/dashboards/AgentDashboard';
import { ExecutiveDashboard } from '../components/dashboards/ExecutiveDashboard';
import { ManagerDashboard } from '../components/dashboards/ManagerDashboard';
import { useApp } from '../context/useApp';

export function DashboardPage() {
  const { auth } = useApp();

  if (auth.role === 'Manager') {
    return <ManagerDashboard />;
  }
  if (auth.role === 'Executive') {
    return <ExecutiveDashboard />;
  }
  return <AgentDashboard />;
}
