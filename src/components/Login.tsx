import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

interface LoginProps {
  onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100 font-sans">
      {/* Container for the entire card, with shadow and rounded corners */}
      <div className="relative flex flex-col md:flex-row bg-white rounded-lg shadow-xl overflow-hidden max-w-4xl w-full">

        {/* Left side - Welcome section with diagonal cut in opposite direction */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-white p-8 relative z-10 welcome-section">
          {/* Removed 'jsx' prop to fix the TypeScript error */}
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
                  placeholder="demo"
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
                  placeholder="********"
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

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 text-lg font-semibold rounded-md shadow-md hover:shadow-lg transition-all duration-200"
              >
                Sign in
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
