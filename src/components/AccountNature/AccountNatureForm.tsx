import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

interface AccountNatureData {
    code: string;
    name: string;
    description: string;
    statementType: string;
    status: boolean;
}

interface AccountNatureFormProps {
    onSave: (accountNature: AccountNatureData) => void;
    onBack: () => void;
}

const statementTypeOptions = [
    { value: 'Balance Sheet', label: 'Balance Sheet' },
    { value: 'Profit and Loss Statement', label: 'Profit and Loss Statement' },
];

const AccountNatureForm: React.FC<AccountNatureFormProps> = ({ onSave, onBack }) => {
    const navigate = useNavigate();
    const [code, setCode] = useState('AN-0000001');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [statementType, setStatementType] = useState('');
    const [status, setStatus] = useState(true);

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    const filteredOptions = statementTypeOptions.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!code || !name || !statementType) {
            // Use the imported toast for validation errors
            toast({
                title: "Validation Error",
                description: "Code, Name, and Statement Type are required fields.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }

        onSave({
            code,
            name,
            description,
            statementType,
            status,
        });

        // Use the imported toast for successful form submission
        toast({
            title: "Success!",
            description: "Account Nature saved successfully.",
            variant: "default",
            duration: 2000,
        });
    };
    
    // New function to handle the back action and display a toast
    const handleBack = () => {
        toast({
            title: "Navigation",
            description: "Navigating back to the previous page.",
            variant: "default",
            duration: 2000,
        });
        onBack();
    };

    const handleSelectOption = (value: string) => {
        setStatementType(value);
        setSearchTerm(statementTypeOptions.find(opt => opt.value === value)?.label || '');
        setIsDropdownOpen(false);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '105%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Account Nature</h1>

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

                <div className="mb-6 w-80">
                    <div className="relative" ref={dropdownRef}>
                        <label htmlFor="statementType" className="block text-sm font-medium text-gray-700 mb-1">
                            Statement Type<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsDropdownOpen(!isDropdownOpen);
                                if (!isDropdownOpen) {
                                    setSearchTerm('');
                                }
                            }}
                        >
                            <span>{statementTypeOptions.find(opt => opt.value === statementType)?.label || "Select Statement Type"}</span>
                            {isDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                        </div>
                        {isDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Statement Type..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredOptions.length > 0 ? (
                                    filteredOptions.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectOption(option.value)}
                                        >
                                            {option.label}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-3 py-2 text-gray-500">No matching options</div>
                                )}
                            </div>
                        )}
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
                        onClick={handleBack} // Now calling the new handleBack function
                        className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Back
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AccountNatureForm;
