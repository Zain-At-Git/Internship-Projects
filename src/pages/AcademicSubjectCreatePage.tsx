import React, { useState } from 'react';
import Header from '@/components/Header'; // Assuming your Header component path
import Sidebar from '@/components/Sidebar'; // Assuming your Sidebar component path
import AcademicSubjectForm from '@/components/AcademicSubjectForm'; // Import the new form component
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { toast } from '@/hooks/use-toast';

const AcademicSubjectCreatePage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Handles the logout logic, passed to the Header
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

    const handleSaveSubject = (subjectData: { code: string; name: string; description: string; status: boolean }) => {
        console.log("Saving new subject:", subjectData);
        // Here you would typically send this data to your backend API
        // For now, we'll just log it and then navigate back.
        navigate('/subjects'); // Navigate back to the subjects list page
    };

    const handleBack = () => {
        navigate('/subjects'); // Navigate back to the subjects list page
    };

    // Ensure only authenticated users can see this page
    if (!isAuthenticated) {
        return <p>Please log in to view this page.</p>; // Or redirect using <Navigate>
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto p-6 bg-gray-100 flex items-center justify-center">
                    {/* Centering the form */}
                    <AcademicSubjectForm onSave={handleSaveSubject} onBack={handleBack} />
                </main>
            </div>
        </div>
    );
};

export default AcademicSubjectCreatePage;