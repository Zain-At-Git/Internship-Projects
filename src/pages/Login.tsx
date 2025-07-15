import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { loginUser, clearMessages } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated, successMessage } = useAppSelector((state) => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Clear any previous errors or messages when component mounts
  useEffect(() => {
    dispatch(clearMessages());
  }, [dispatch]);

  // Show success toast when login is successful
  useEffect(() => {
    if (successMessage) {
      toast({
        description: "Login successful! Welcome back.",
        variant: "success",
        duration: 2000,
      });
      // Clear the success message immediately after showing the toast
      dispatch(clearMessages());
    }
  }, [successMessage, dispatch]);

  // Show error toast when login fails and clear it immediately
  useEffect(() => {
    if (error) {
      toast({
        description: error,
        variant: "destructive",
        duration: 2000,
      });
      // Clear the error message immediately after showing the toast
      // This is crucial to prevent the toast from reappearing on re-renders
      // or staying "stuck" if the error state isn't naturally cleared by another action.
      dispatch(clearMessages());
    }
  }, [error, dispatch]); // Depend on 'error' and 'dispatch'

  // Handle successful authentication - redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Dispatch loginUser; the thunk will handle setting error/success
    dispatch(loginUser({ username, password }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100 font-sans">
      {/* Container for the entire card, with shadow and rounded corners */}
      <div className="relative flex flex-col md:flex-row bg-white rounded-lg shadow-xl overflow-hidden max-w-4xl w-full">

        {/* Left side - Welcome section with diagonal cut in opposite direction */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-white p-8 relative z-10 welcome-section">
          <style>{`
            .welcome-section {
              /* Define the diagonal cut using clip-path for the opposite direction */
              clip-path: polygon(0 0, 100% 0, 90% 100%, 0 100%);
              /* This creates a diagonal from the top-right (100% 0) to the bottom-right shifted left (90% 100%) */
            }

            /* Responsive adjustments: remove diagonal on smaller screens */
            @media (max-width: 768px) {
              .welcome-section {
                clip-path: none; /* Remove clip-path on small screens for a standard rectangle */
                border-bottom-left-radius: 0; /* Ensure corners are consistent */
                border-bottom-right-radius: 0;
              }
            }
          `}</style>
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">
              Welcome to
            </h1>
            <h2 className="text-5xl font-bold text-orange-500">
              ALGO ERP
            </h2>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 relative">
          <div className="w-full max-w-sm">
            {/* Logo from public folder */}
            <div className="text-center mb-8">
              <img src="/login-logo.png" alt="My Company Logo" className="mx-auto h-20" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <Input
                  type="text"
                  placeholder="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-gray-300 focus:ring-orange-500 focus:border-orange-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-gray-300 focus:ring-orange-500 focus:border-orange-500"
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className="rounded-sm border border-gray-300 data-[state=checked]:bg-orange-500 data-[state=checked]:text-white"
                />
                <label htmlFor="remember" className="text-sm text-gray-600">
                  Remember Me
                </label>
              </div>

              {/* These loading/error messages are now redundant if using toasts for feedback */}
              {/* {isLoading && (
                <div className="text-center text-blue-600 text-sm">
                  Logging in...
                </div>
              )}
              {error && (
                <div className="text-center text-red-600 text-sm">
                  {error}
                </div>
              )} */}

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 text-lg font-semibold rounded-md shadow-md hover:shadow-lg transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;