import React, { useState } from 'react';
import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';
import VendorPaymentForm from '@/components/VendorPayment/VendorPaymentForm'; // Changed import to VendorPaymentForm
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const CreateVendorPaymentPage = () => { // Changed component name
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

    // These handlers will receive the VendorPaymentData from the form
    const handleSave = (data: any) => {
        console.log('Save Vendor Payment Data:', data);
        // In a real application, you would send this data to your backend API
        toast({
            title: "Success!",
            description: "Vendor Payment saved successfully.",
            variant: "default",
            duration: 2000,
        });
        navigate('/vendorpayment'); // Navigate back to the vendor payment list
    };

    const handleSaveAndNew = (data: any) => {
        console.log('Save & New Vendor Payment Data:', data);
        // In a real application, you would send this data to your backend API
        toast({
            title: "Success!",
            description: "Vendor Payment saved and new form prepared.",
            variant: "default",
            duration: 2000,
        });
        // The form itself handles resetting its state for a new entry
    };

    const handleAllocatePayment = (data: any) => {
        console.log('Allocate Vendor Payment Data:', data);
        // In a real application, you would send this data to your backend API for allocation
        toast({
            title: "Success!",
            description: "Vendor Payment allocated successfully.",
            variant: "default",
            duration: 2000,
        });
        navigate('/vendorpayment'); // Navigate back after allocation
    };

    const handleBack = () => {
        navigate('/vendorpayment'); // Navigate back to the vendor payment list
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
                    <VendorPaymentForm // Render the VendorPaymentForm component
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

export default CreateVendorPaymentPage; // Changed export name
