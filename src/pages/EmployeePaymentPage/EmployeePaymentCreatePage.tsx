import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeePaymentForm from '@/components/EmployeePayment/EmployeePaymentForm'; // Import the EmployeePaymentForm component
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

// Assuming the data for EmployeePaymentForm has this structure.
interface EmployeePaymentFormData {
    employeeId: number;
    paymentType: string;
    paymentDate: string;
    amount: string | number;
    paymentNote: string;
    status: boolean;
}

const EmployeePaymentCreatePage = () => {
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

    const handleSaveEmployeePayment = (paymentData: EmployeePaymentFormData) => {
        console.log("Saving new employee payment:", paymentData);
        // Add your logic to save the data here
        // For now, it navigates back to the payment list page
        navigate('/employeepayment');
    };

    const handleBack = () => {
        navigate('/employeepayment');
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
                    <EmployeePaymentForm onSave={handleSaveEmployeePayment} onBack={handleBack} />
                </main>
            </div>
        </div>
    );
};

export default EmployeePaymentCreatePage;
