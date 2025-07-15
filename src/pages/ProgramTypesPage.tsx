import React, { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import ProgramTypeList from '@/components/ProgramTypeList'; 
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const ProgramTypesPage = () => { 
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // This handles the logout logic, passed to the Header
    const handleLogout = () => {
        toast({
            title: "Logged Out",
            description: "You have been successfully logged out.",
            variant: "default", // Ensure this matches your toast variants
            duration: 2000,
        });
        dispatch(logout());
        navigate('/login', { replace: true });
    };

    // Ensure only authenticated users can see this page
    if (!isAuthenticated) {
        // You might want to use a more robust AuthGuard here if you've created one
        return <p>Please log in to view this page.</p>; // Or redirect using <Navigate>
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto p-6">
                    {/* Render your ProgramTypeList component here */}
                    <ProgramTypeList /> {/* <--- Render ProgramTypeList */}
                </main>
            </div>
        </div>
    );
};

export default ProgramTypesPage; 