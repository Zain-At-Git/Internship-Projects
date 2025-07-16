import React, { useState } from 'react';
import { toast } from '@/hooks/use-toast';

interface DepartmentData {
    code: string;
    name: string;
    manager: string;
    description: string;
    status: boolean;
}

interface DepartmentFormProps {
    onSave: (department: DepartmentData) => void;
    onBack: () => void;
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({ onSave, onBack }) => {
    const [code, setCode] = useState('DEPT-0000001');
    const [name, setName] = useState('');
    const [manager, setManager] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!code || !name || !manager) {
            toast({
                title: "Validation Error",
                description: "Code, Name, and Manager are required fields.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }
        onSave({ code, name, manager, description, status });
        toast({
            title: "Success!",
            description: "Department saved successfully.",
            variant: "default",
            duration: 2000,
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '85vh' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Department</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                            Code<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="code"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="manager" className="block text-sm font-medium text-gray-700 mb-1">
                            Manager<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="manager"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={manager}
                            onChange={(e) => setManager(e.target.value)}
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
        </div>
    );
};

export default DepartmentForm;