import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Bell, Home, LogOut, LayoutDashboard, Languages } from 'lucide-react'; // Import Languages icon
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';
import { useTranslation } from '../../contexts/TranslationContext';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
    onLogout: () => void;
}

const Header = ({ onLogout }: HeaderProps) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAppSelector((state) => state.auth);
    const { currentLanguage, changeLanguage, availableLanguages } = useTranslation();

    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);

    const userDropdownRef = useRef<HTMLDivElement>(null);
    const languageDropdownRef = useRef<HTMLDivElement>(null);

    const handleLogout = () => {
        toast({
            description: "You have been successfully logged out.",
            duration: 2000,
            variant: "default",
        });
        dispatch(logout());
        onLogout();
        setUserDropdownOpen(false);
    };

    const handleDashboardClick = () => {
        navigate('/dashboard');
        setUserDropdownOpen(false);
    };

    const handleLanguageChange = (languageCode: string, languageName: string) => {
        changeLanguage(languageCode as any);
        toast({
            description: `Language changed to ${languageName}`,
            duration: 1500,
        });
        setLanguageDropdownOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
                setUserDropdownOpen(false);
            }
            if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
                setLanguageDropdownOpen(false);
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
                <Link to="/admindashboard" className="cursor-pointer">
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

                <div className="relative" ref={languageDropdownRef}>
                    <button
                        type="button"
                        className="flex items-center p-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                        onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                    >
                        <Languages className="mr-2 h-4 w-4" />
                        {availableLanguages.find(lang => lang.code === currentLanguage)?.name || 'English'}
                    </button>
                    {languageDropdownOpen && (
                        <div
                            className="absolute right-0 mt-2 w-40 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-gray-700 dark:divide-gray-600 z-10"
                            id="language-dropdown-menu"
                        >
                            <ul className="py-2">
                                {availableLanguages.map((language) => (
                                    <li key={language.code}>
                                        <a
                                            href="#"
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                handleLanguageChange(language.code, language.name); 
                                            }}
                                            className={`flex items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white ${
                                                currentLanguage === language.code 
                                                    ? 'bg-gray-100 text-gray-900 dark:bg-gray-600 dark:text-white' 
                                                    : 'text-gray-700 dark:text-gray-200'
                                            }`}
                                        >
                                            <img 
                                                src={language.flag} 
                                                alt={`${language.name} flag`} 
                                                className="mr-2 h-4 w-6" 
                                            />
                                            {language.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="relative" ref={userDropdownRef}>
                    <button
                        type="button"
                        className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
                        id="user-menu-button"
                        aria-expanded={userDropdownOpen}
                        data-dropdown-toggle="user-dropdown"
                        onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    >
                        <span className="sr-only">Open user menu</span>
                        <img className="w-9 h-9 rounded-full" src="./woman-7062133_1280.png" alt="user photo" />
                    </button>

                    {userDropdownOpen && (
                        <div
                            className="absolute right-0 mt-2 w-48 text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-gray-700 dark:divide-gray-600 z-10"
                            id="user-dropdown-menu"
                        >
                            <div className="px-4 py-3">
                                <span className="block text-sm text-gray-900 dark:text-white">
                                    {user?.username || 'Guest'}
                                </span>
                            </div>
                            <ul className="py-2" aria-labelledby="user-menu-button">
                                <li>
                                    <a
                                        href="#"
                                        onClick={handleDashboardClick}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                                    >
                                        <LayoutDashboard className="mr-2 h-4 w-4" />
                                        Dashboard
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        onClick={handleLogout}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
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