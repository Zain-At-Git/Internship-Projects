import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
// Assuming '@/hooks/use-toast' is a valid path. If not, a placeholder is used.
import { toast } from '@/hooks/use-toast'; 

interface ChartOfAccountFormProps {
    onSave: (account: { 
        code: string; 
        name: string; 
        parentAccount: string;
        accountNature: string;
        accountGroup: string;
        openingBalance: number;
        status: boolean 
    }) => void;
    onBack: () => void;
}

// Data for the dropdowns
const parentAccountOptions = [
    'Assets',
    'Liabilities',
    'Equity',
    'Revenue',
    'Expenses',
];

const accountNatureOptions = [
    'Debit',
    'Credit',
];

const accountGroupOptions = [
    'Current Assets',
    'Non-Current Assets',
    'Current Liabilities',
    'Non-Current Liabilities',
    'Equity',
    'Revenue',
    'Cost of Sales',
    'Operating Expenses',
];

const ChartOfAccountCreateForm: React.FC<ChartOfAccountFormProps> = ({ onSave, onBack }) => {
    // State for form fields
    const [code, setCode] = useState('COA-0000001'); 
    const [name, setName] = useState('');
    const [parentAccount, setParentAccount] = useState('');
    const [accountNature, setAccountNature] = useState('');
    const [accountGroup, setAccountGroup] = useState('');
    const [openingBalance, setOpeningBalance] = useState(0);
    const [status, setStatus] = useState(true);

    // State for searchable dropdowns
    const [parentAccountSearchTerm, setParentAccountSearchTerm] = useState('');
    const [isParentAccountDropdownOpen, setIsParentAccountDropdownOpen] = useState(false);
    const parentAccountDropdownRef = useRef<HTMLDivElement>(null);

    const [accountNatureSearchTerm, setAccountNatureSearchTerm] = useState('');
    const [isAccountNatureDropdownOpen, setIsAccountNatureDropdownOpen] = useState(false);
    const accountNatureDropdownRef = useRef<HTMLDivElement>(null);

    const [accountGroupSearchTerm, setAccountGroupSearchTerm] = useState('');
    const [isAccountGroupDropdownOpen, setIsAccountGroupDropdownOpen] = useState(false);
    const accountGroupDropdownRef = useRef<HTMLDivElement>(null);

    // Filter the options based on the search term
    const filteredParentAccounts = parentAccountOptions.filter(option =>
        option.toLowerCase().includes(parentAccountSearchTerm.toLowerCase())
    );

    const filteredAccountNatures = accountNatureOptions.filter(option =>
        option.toLowerCase().includes(accountNatureSearchTerm.toLowerCase())
    );

    const filteredAccountGroups = accountGroupOptions.filter(option =>
        option.toLowerCase().includes(accountGroupSearchTerm.toLowerCase())
    );

    // Effect to close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                parentAccountDropdownRef.current && !parentAccountDropdownRef.current.contains(event.target as Node) &&
                accountNatureDropdownRef.current && !accountNatureDropdownRef.current.contains(event.target as Node) &&
                accountGroupDropdownRef.current && !accountGroupDropdownRef.current.contains(event.target as Node)
            ) {
                setIsParentAccountDropdownOpen(false);
                setIsAccountNatureDropdownOpen(false);
                setIsAccountGroupDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelectParentAccount = (value: string) => {
        setParentAccount(value);
        setParentAccountSearchTerm(value);
        setIsParentAccountDropdownOpen(false);
    };

    const handleSelectAccountNature = (value: string) => {
        setAccountNature(value);
        setAccountNatureSearchTerm(value);
        setIsAccountNatureDropdownOpen(false);
    };

    const handleSelectAccountGroup = (value: string) => {
        setAccountGroup(value);
        setAccountGroupSearchTerm(value);
        setIsAccountGroupDropdownOpen(false);
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!code || !name || !parentAccount || !accountNature || !accountGroup) {
            toast({
                title: "Validation Error",
                description: "Code, Name, Parent Account, Account Nature, and Account Group are required.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }
        onSave({ code, name, parentAccount, accountNature, accountGroup, openingBalance, status });
        toast({
            title: "Success!",
            description: "Chart of Account entry saved successfully.",
            variant: "default",
            duration: 2000,
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '95%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Chart of Account</h1>

            <form onSubmit={handleSubmit}>
                {/* First set of fields */}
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

                {/* Second set of fields with new dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="relative" ref={parentAccountDropdownRef}>
                        <label htmlFor="parentAccount" className="block text-sm font-medium text-gray-700 mb-1">
                            Parent Account<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsParentAccountDropdownOpen(!isParentAccountDropdownOpen);
                                if (!isParentAccountDropdownOpen) {
                                    setParentAccountSearchTerm('');
                                }
                            }}
                        >
                            <span>{parentAccount || "Select Parent Account"}</span>
                            {isParentAccountDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                        </div>
                        {isParentAccountDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Parent Account..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={parentAccountSearchTerm}
                                    onChange={(e) => setParentAccountSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredParentAccounts.length > 0 ? (
                                    filteredParentAccounts.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectParentAccount(option)}
                                        >
                                            {option}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-3 py-2 text-gray-500">No matching options</div>
                                )}
                            </div>
                        )}
                    </div>
                    
                    <div className="relative" ref={accountNatureDropdownRef}>
                        <label htmlFor="accountNature" className="block text-sm font-medium text-gray-700 mb-1">
                            Account Nature<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsAccountNatureDropdownOpen(!isAccountNatureDropdownOpen);
                                if (!isAccountNatureDropdownOpen) {
                                    setAccountNatureSearchTerm('');
                                }
                            }}
                        >
                            <span>{accountNature || "Select Account Nature"}</span>
                            {isAccountNatureDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                        </div>
                        {isAccountNatureDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Account Nature..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={accountNatureSearchTerm}
                                    onChange={(e) => setAccountNatureSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredAccountNatures.length > 0 ? (
                                    filteredAccountNatures.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectAccountNature(option)}
                                        >
                                            {option}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-3 py-2 text-gray-500">No matching options</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Third set of fields with new dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="relative" ref={accountGroupDropdownRef}>
                        <label htmlFor="accountGroup" className="block text-sm font-medium text-gray-700 mb-1">
                            Account Group<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsAccountGroupDropdownOpen(!isAccountGroupDropdownOpen);
                                if (!isAccountGroupDropdownOpen) {
                                    setAccountGroupSearchTerm('');
                                }
                            }}
                        >
                            <span>{accountGroup || "Select Account Group"}</span>
                            {isAccountGroupDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                        </div>
                        {isAccountGroupDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Account Group..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={accountGroupSearchTerm}
                                    onChange={(e) => setAccountGroupSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredAccountGroups.length > 0 ? (
                                    filteredAccountGroups.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectAccountGroup(option)}
                                        >
                                            {option}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-3 py-2 text-gray-500">No matching options</div>
                                )}
                            </div>
                        )}
                    </div>
                    <div>
                        <label htmlFor="openingBalance" className="block text-sm font-medium text-gray-700 mb-1">
                            Opening Balance
                        </label>
                        <input
                            type="number"
                            id="openingBalance"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={openingBalance}
                            onChange={(e) => setOpeningBalance(Number(e.target.value))}
                        />
                    </div>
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

export default ChartOfAccountCreateForm;
