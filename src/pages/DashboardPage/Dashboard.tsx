import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '@/components/Sidebar/Sidebar';
import DashboardContent from '@/components/Dashboard/DashboardContent';
import Header from '@/components/Header/Header';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout, clearMessages } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, successMessage, user } = useAppSelector((state) => state.auth);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated && successMessage) {
      toast({
        description: `Welcome back, ${user?.username}!`,
        variant: "success",
        duration: 2000,
      });
      dispatch(clearMessages());
    }
  }, [isAuthenticated, successMessage, user, dispatch]);

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
      variant: "default",
      duration: 2000, 
    });
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto p-6">
          <DashboardContent />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;