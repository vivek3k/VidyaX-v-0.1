import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import SkillExchangeDashboard from '@/components/dashboards/SkillExchangeDashboard';
import LearnOnlyDashboard from '@/components/dashboards/LearnOnlyDashboard';
import StartupDashboard from '@/components/dashboards/StartupDashboard';
import AdminDashboard from '@/components/dashboards/AdminDashboard';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const dashboardComponents = {
    'skill-exchange': SkillExchangeDashboard,
    'learn-only': LearnOnlyDashboard,
    'startup': StartupDashboard,
    'admin': AdminDashboard,
  };

  const DashboardComponent = dashboardComponents[user.role];

  return (
    <div className="min-h-screen">
      <DashboardComponent />
    </div>
  );
};

export default Dashboard;
