import React, { useState } from 'react';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import CustomerPaymentForm from '@/components/CustomerPayment/CustomerPaymentForm'; 
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const CreateCustomerPaymentPage = () => {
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

    const handleSave = (data: any) => {
        console.log('Save Data:', data);
        navigate('/customerpayment'); 
    };
    const handleSaveAndNew = (data: any) => {
        console.log('Save & New Data:', data);
    };

    const handleAllocatePayment = (data: any) => {
        console.log('Allocate Payment Data:', data);
    };

    const handleBack = () => {
        navigate('/customerpayment');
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
                <main className="flex-1 overflow-y-auto p-6">
                    <CustomerPaymentForm
                        onSave={handleSave}
                        onSaveAndNew={handleSaveAndNew}
                        onAllocatePayment={handleAllocatePayment}
                        onBack={handleBack}
                    />
                </main>
            </div>
        </div>
    );
};

export default CreateCustomerPaymentPage;