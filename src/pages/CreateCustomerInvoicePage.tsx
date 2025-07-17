import React, { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import CreateCustomerInvoiceForm from '@/components/CreateCustomerInvoicePage'; // Assuming the component is named CreateCustomerInvoicePage.tsx and imported as CreateCustomerInvoiceForm for clarity on this page.
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const CreateCustomerInvoicePage = () => {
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


    const handleSaveInvoice = () => {
        console.log("Invoice save initiated (from page component). Navigating back to list.");
        navigate('/customerinvoice'); 
    };

    const handleBack = () => {
        console.log("Navigating back to customer invoice list.");
        navigate('/customerinvoice'); 
    };

    if (!isAuthenticated) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <p className="text-xl text-gray-700">Please log in to view this page.</p>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto p-6 bg-gray-100 flex items-center justify-center">
                    {/* Render the CreateCustomerInvoiceForm component */}
                    {/* We pass handleSaveInvoice and handleBack as props if the form needs to trigger navigation */}
                    <CreateCustomerInvoiceForm onSave={handleSaveInvoice} onBack={handleBack} />
                </main>
            </div>
        </div>
    );
};

export default CreateCustomerInvoicePage;