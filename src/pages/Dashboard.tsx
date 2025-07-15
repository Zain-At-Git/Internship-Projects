import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import DashboardContent from '@/components/DashboardContent';
import Header from '@/components/Header';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { logout, clearMessages } from '../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, successMessage } = useAppSelector((state) => state.auth);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Show success message when user first enters dashboard
  useEffect(() => {
    if (isAuthenticated && successMessage) {
      toast({
        title: "Welcome!",
        description: successMessage,
        duration: 5000,
      });
      // Clear the success message after showing it
      setTimeout(() => {
        dispatch(clearMessages());
      }, 100);
    }
  }, [isAuthenticated, successMessage, dispatch]);

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
      duration: 3000,
    });
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  // Don't render dashboard if not authenticated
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