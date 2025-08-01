import React, { useState } from 'react';
import Header from '@/components/Header/Header'; 
import Sidebar from '@/components/Sidebar/Sidebar';
import AcademicSectionForm from '@/components/AcademicSection/AcademicSectionForm'; 
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { logout } from '../../store/slices/authSlice';
import { toast } from '@/hooks/use-toast'; 

interface AcademicSectionData {
    code: string;
    name: string;
    description: string;
    status: boolean;
}

const AcademicSectionCreatePage = () => {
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

    const handleSaveAcademicSection = (sectionData: AcademicSectionData) => {
        console.log("Saving new academic section:", sectionData);
        navigate('/section'); 
    };

    const handleBack = () => {
        navigate('/section'); 
    };

    if (!isAuthenticated) {
        return <p>Please log in to view this page.</p>;
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto p-6 bg-gray-100 flex items-center justify-center">
                    <AcademicSectionForm onSave={handleSaveAcademicSection} onBack={handleBack} />
                </main>
            </div>
        </div>
    );
};

export default AcademicSectionCreatePage;