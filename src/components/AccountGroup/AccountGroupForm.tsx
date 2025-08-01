import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle, CheckCircle } from 'lucide-react';

// Define the shape of the data the form will submit
interface AccountGroupFormProps {
    onSave: (accountGroup: { groupCode: string; groupName: string; description: string; status: boolean }) => void;
    onBack: () => void;
}

// A simple mock for the toast notification system
// In a real application, you would use a library like shadcn/ui's toast or a similar solution.
const useToast = () => {
    const [toastState, setToastState] = useState({ visible: false, title: '', description: '', variant: 'default' });

    const toast = (options: { title: string; description: string; variant: string; duration: number }) => {
        setToastState({ ...options, visible: true });
        setTimeout(() => {
            setToastState(prev => ({ ...prev, visible: false }));
        }, options.duration);
    };

    const ToastComponent = () => (
        toastState.visible ? (
            <div
                className={`fixed top-4 right-4 p-4 rounded-md shadow-lg flex items-center transition-opacity duration-300 ${
                    toastState.variant === 'destructive' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                }`}
            >
                {toastState.variant === 'destructive' ? <XCircle className="h-5 w-5 mr-2" /> : <CheckCircle className="h-5 w-5 mr-2" />}
                <div>
                    <div className="font-semibold">{toastState.title}</div>
                    <div className="text-sm">{toastState.description}</div>
                </div>
            </div>
        ) : null
    );

    return { toast, ToastComponent };
};

const AccountGroupForm: React.FC<AccountGroupFormProps> = ({ onSave, onBack }) => {
    // State for the form inputs
    const [groupCode, setGroupCode] = useState('AG-0001');
    const [groupName, setGroupName] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState(true);

    const { toast, ToastComponent } = useToast();

    // Handler for form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple form validation
        if (!groupCode || !groupName) {
            toast({
                title: "Validation Error",
                description: "Group Code and Group Name are required fields.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }
        // Call the onSave prop with the form data
        onSave({ groupCode, groupName, description, status });
        // Show success toast
        toast({
            title: "Success!",
            description: "Account Group saved successfully.",
            variant: "default",
            duration: 2000,
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '90%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Account Group</h1>
            
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="groupCode" className="block text-sm font-medium text-gray-700 mb-1">
                            Group Code<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="groupCode"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={groupCode}
                            onChange={(e) => setGroupCode(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="groupName" className="block text-sm font-medium text-gray-700 mb-1">
                            Group Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="groupName"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        id="description"
                        rows={4}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-y"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>

                <div className="mb-6 flex items-center">
                    <input
                        type="checkbox"
                        id="status"
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        checked={status}
                        onChange={(e) => setStatus(e.target.checked)}
                    />
                    <label htmlFor="status" className="ml-2 block text-sm font-medium text-gray-700">
                        Status
                    </label>
                </div>

                <div className="flex justify-start space-x-4">
                    <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={onBack}
                        className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Back
                    </button>
                </div>
            </form>
            
            <ToastComponent />
        </div>
    );
};

export default AccountGroupForm;
