import React, { useState } from 'react';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import ChartOfAccountCreateForm from '@/components/ChartOfAccount/ChartOfAccountCreateForm'; 
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

interface ChartOfAccountData {
    code: string;
    name: string;
    parentAccount: string;
    accountNature: string;
    accountGroup: string;
    openingBalance: number;
    status: boolean;
}

const ChartOfAccountsCreatePage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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

    /**
     * Handles saving a new chart of account entry.
     * In a real application, this is where you would make an API call to a backend.
     * After saving, it navigates the user back to the list page.
     * @param accountData The data for the new chart of account.
     */
    const handleSaveChartOfAccount = (accountData: ChartOfAccountData) => {
        console.log("Saving new chart of account:", accountData);
        navigate('/chartofaccount'); 
    };

    const handleBack = () => {
        navigate('/chartofaccount'); 
    };

    if (!isAuthenticated) {
        return <p>Please log in to view this page.</p>;
    }

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
            
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} />
                
                <main className="flex-1 overflow-y-auto p-6 bg-gray-100 flex items-center justify-center">
                    <ChartOfAccountCreateForm onSave={handleSaveChartOfAccount} onBack={handleBack} /> 
                </main>
            </div>
        </div>
    );
};

export default ChartOfAccountsCreatePage;
