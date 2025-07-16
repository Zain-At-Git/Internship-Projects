import React, { useState } from 'react';
import { toast } from '@/hooks/use-toast'; 

interface AcademicSectionData {
    code: string;
    name: string;
    description: string;
    status: boolean;
}

interface AcademicSectionFormProps {
    onSave: (sectionData: AcademicSectionData) => void;
    onBack: () => void;
    initialData?: AcademicSectionData; 
}

const AcademicSectionForm: React.FC<AcademicSectionFormProps> = ({ onSave, onBack, initialData }) => {
    const [code, setCode] = useState(initialData?.code || 'SEC-0000001');
    const [name, setName] = useState(initialData?.name || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [status, setStatus] = useState(initialData?.status ?? true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!code || !name) {
            toast({
                title: "Validation Error",
                description: "Section Code and Name are required fields.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }
        onSave({ code, name, description, status });
        toast({
            title: "Success!",
            description: "Academic Section saved successfully.",
            variant: "default",
            duration: 2000,
        });
        if (!initialData) {
            setCode('SEC-0000001'); 
            setName('');
            setDescription('');
            setStatus(true);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '100%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Academic Section</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                            Section Code<span className="text-red-500">*</span> 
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
                            Section Name<span className="text-red-500">*</span> 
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

export default AcademicSectionForm;