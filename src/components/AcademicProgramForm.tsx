import React, { useState } from 'react';
import { toast } from '@/hooks/use-toast';

interface AcademicProgramData {
    code: string;
    name: string;
    description: string;
    programType: string;
    programFee: number;
    status: boolean;
}

interface AcademicProgramFormProps {
    onSave: (academicProgram: AcademicProgramData) => void;
    onBack: () => void;
}

// Dummy data for Program Type dropdown
const programTypeOptions = [
    { value: '', label: 'Select Program Type' },
    { value: 'Undergraduate', label: 'Undergraduate' },
    { value: 'Postgraduate', label: 'Postgraduate' },
    { value: 'Diploma', label: 'Diploma' },
    { value: 'Associate', label: 'Associate' },
    { value: 'Doctorate', label: 'Doctorate' },
];

const AcademicProgramForm: React.FC<AcademicProgramFormProps> = ({ onSave, onBack }) => {
    // State variables for the form fields
    const [code, setCode] = useState('AP-0000001');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [programType, setProgramType] = useState('');
    const [programFee, setProgramFee] = useState<number | ''>('');
    const [status, setStatus] = useState(true);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation for required fields, including new ones
        if (!code || !name || !programType || programFee === '' || isNaN(Number(programFee))) {
            toast({
                title: "Validation Error",
                description: "Code, Name, Program Type, and Program Fee are required fields.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }

        // Call the onSave prop with the form data
        onSave({
            code,
            name,
            description,
            programType,
            programFee: Number(programFee), // Ensure programFee is a number
            status,
        });

        toast({
            title: "Success!",
            description: "Academic Program saved successfully.",
            variant: "default",
            duration: 2000,
        });
    };

    return (
        // Changed height from '85vh' to '100%' to match ClassForm
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '100%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Academic Program</h1>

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
                        <label htmlFor="programType" className="block text-sm font-medium text-gray-700 mb-1">
                            Program Type<span className="text-red-500">*</span>
                        </label>
                        <select
                            id="programType"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={programType}
                            onChange={(e) => setProgramType(e.target.value)}
                            required
                        >
                            {programTypeOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="programFee" className="block text-sm font-medium text-gray-700 mb-1">
                            Program Fee<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            id="programFee"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={programFee}
                            onChange={(e) => setProgramFee(e.target.value === '' ? '' : Number(e.target.value))}
                            required
                            min="0"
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

                {/* Status Checkbox */}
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

                {/* Action Buttons */}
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

export default AcademicProgramForm;