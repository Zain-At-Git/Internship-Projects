import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Bell, Home, LogOut, LayoutDashboard } from 'lucide-react'; // Import new icons
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';
import { Link, useNavigate } from 'react-router-dom'; // Ensure Link is imported

interface HeaderProps {
    onLogout: () => void;
}

const Header = ({ onLogout }: HeaderProps) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleLogout = () => {
        toast({
            description: "You have been successfully logged out.",
            duration: 2000,
            variant: "default",
        });
        dispatch(logout());
        onLogout();
        setDropdownOpen(false);
    };

    const handleDashboardClick = () => {
        navigate('/dashboard');
        setDropdownOpen(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center">
                {/* Wrap the logo with Link component */}
                <Link to="/dashboard" className="cursor-pointer">
                    <img src="/logo.png" alt="My Company Logo" className="h-10" />
                </Link>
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

                {/* User Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                        id="user-menu-button"
                        aria-expanded={dropdownOpen}
                        data-dropdown-toggle="user-dropdown"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <span className="sr-only">Open user menu</span>
                        <img className="w-9 h-9 rounded-full" src="./woman-7062133_1280.png" alt="user photo" />
                    </button>

                    {/* Dropdown menu */}
                    {dropdownOpen && (
                        <div
                            className="absolute right-0 mt-2 w-48 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-gray-700 dark:divide-gray-600"
                            id="user-dropdown-menu"
                        >
                            <div className="px-4 py-3">
                                <span className="block text-sm text-gray-900 dark:text-white">
                                    {user?.username || 'Guest'}
                                </span>
                            </div>
                            <ul className="py-2" aria-labelledby="user-menu-button">
                                <li>
                                    {/* No change needed here, as you already have a handler */}
                                    <a
                                        href="#"
                                        onClick={handleDashboardClick}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                                    >
                                        <LayoutDashboard className="mr-2 h-4 w-4" /> {/* Dashboard Icon */}
                                        Dashboard
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={handleLogout}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" /> {/* Logout Icon */}
                                        Sign out
                                    </a>
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;