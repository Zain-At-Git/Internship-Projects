import { useState, useEffect } from 'react';
import Login from '@/components/Login';
import Dashboard from '@/components/Dashboard';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { restoreSession } from '../store/slices/authSlice';

const Index = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [isLoggedIn, setIsLoggedIn] = useState(isAuthenticated);

  // Restore session on component mount
  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  // Update local state when Redux auth state changes
  useEffect(() => {
    setIsLoggedIn(isAuthenticated);
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard onLogout={handleLogout} />
      )}
    </div>
  );
};

export default Index;
