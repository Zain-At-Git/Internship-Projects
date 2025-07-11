
import { Button } from '@/components/ui/button';
import { Search, Bell } from 'lucide-react';

interface HeaderProps {
  onLogout: () => void;
}

const Header = ({ onLogout }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-orange-500 rounded transform rotate-45"></div>
        <div className="w-6 h-6 bg-slate-800 rounded transform -rotate-12 -ml-2"></div>
        <span className="text-xl font-bold text-slate-800 ml-3">
          <span className="text-slate-800">ALGO</span>{' '}
          <span className="text-orange-500">ERP</span>
        </span>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        
        <div className="relative">
          <Bell className="w-6 h-6 text-gray-600" />
          <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </div>

        <Button
          onClick={onLogout}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        >
          Logout
        </Button>
      </div>
    </header>
  );
};

export default Header;
