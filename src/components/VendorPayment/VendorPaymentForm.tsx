import React, { useState, useEffect, useRef } from 'react';
import { toast } from '@/hooks/use-toast'; 
import { Plus, Save, X, Calendar as CalendarIcon } from 'lucide-react';

interface VendorPaymentData {
    grn: string;
    vendor: string;
    paymentType: 'CASH' | 'CREDIT' | 'RETURN' | 'BANK TRANSFER' | 'CHEQUE' | 'ADVANCE PAYMENT' | '';
    paymentDate: string;
    bank: string;
    branch: string;
    chequeNo: string;
    chequeDate: string;
    chequeCashDate: string;
    amount: number | '';
    creditAmount: number | '';
    status: 'Active' | 'In-Active';
    paymentNote: string;
}

interface VendorPaymentFormProps {
    onSave: (paymentData: VendorPaymentData) => void;
    onSaveAndNew: (paymentData: VendorPaymentData) => void;
    onAllocatePayment: (paymentData: VendorPaymentData) => void;
    onBack: () => void;
}

// Dummy Data (replace with actual API calls in a real application)
const dummyVendors = [
    "Vendor A",
    "Vendor B",
    "Vendor C",
    "Vendor D",
    "Vendor E",
];

const dummyBanks = [
    "Habib Bank Limited (HBL)",
    "United Bank Limited (UBL)",
    "Meezan Bank Limited",
    "National Bank of Pakistan (NBP)",
    "Allied Bank Limited (ABL)",
    "Bank Alfalah Limited",
    "JS Bank Limited",
    "Bank Al Habib Limited"
];

const dummyBranches = [
    "Main Branch, Lahore",
    "Defence Branch, Karachi",
    "Model Town Branch, Lahore",
    "Blue Area Branch, Islamabad",
    "Gulberg Branch, Lahore",
    "Saddar Branch, Rawalpindi",
    "Shahrah-e-Faisal Branch, Karachi",
    "Liberty Market Branch, Lahore"
];

const paymentTypeOptions: ('CASH' | 'CREDIT' | 'RETURN' | 'BANK TRANSFER' | 'CHEQUE' | 'ADVANCE PAYMENT')[] = [
    "CASH",
    "CREDIT",
    "RETURN",
    "BANK TRANSFER",
    "CHEQUE",
    "ADVANCE PAYMENT",
];

const VendorPaymentForm: React.FC<VendorPaymentFormProps> = ({ onSave, onSaveAndNew, onAllocatePayment, onBack }) => {
    const [formData, setFormData] = useState<VendorPaymentData>({
        grn: '',
        vendor: '',
        paymentType: '',
        paymentDate: '',
        bank: '',
        branch: '',
        chequeNo: '',
        chequeDate: '',
        chequeCashDate: '',
        amount: '',
        creditAmount: '',
        status: 'Active',
        paymentNote: '',
    });

    const [isVendorDropdownOpen, setIsVendorDropdownOpen] = useState(false);
    const [vendorSearchTerm, setVendorSearchTerm] = useState('');
    const vendorRef = useRef<HTMLDivElement>(null);

    const [isPaymentTypeDropdownOpen, setIsPaymentTypeDropdownOpen] = useState(false);
    const [paymentTypeSearchTerm, setPaymentTypeSearchTerm] = useState('');
    const paymentTypeRef = useRef<HTMLDivElement>(null);

    const [isBankDropdownOpen, setIsBankDropdownOpen] = useState(false);
    const [bankSearchTerm, setBankSearchTerm] = useState('');
    const bankRef = useRef<HTMLDivElement>(null);

    const [isBranchDropdownOpen, setIsBranchDropdownOpen] = useState(false);
    const [branchSearchTerm, setBranchSearchTerm] = useState('');
    const branchRef = useRef<HTMLDivElement>(null);

    const filteredVendorOptions = dummyVendors.filter(option =>
        option.toLowerCase().includes(vendorSearchTerm.toLowerCase())
    );

    const filteredPaymentTypeOptions = paymentTypeOptions.filter(option =>
        option.toLowerCase().includes(paymentTypeSearchTerm.toLowerCase())
    );

    const filteredBankOptions = dummyBanks.filter(option =>
        option.toLowerCase().includes(bankSearchTerm.toLowerCase())
    );

    const filteredBranchOptions = dummyBranches.filter(option =>
        option.toLowerCase().includes(branchSearchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (vendorRef.current && !vendorRef.current.contains(event.target as Node)) {
                setIsVendorDropdownOpen(false);
            }
            if (paymentTypeRef.current && !paymentTypeRef.current.contains(event.target as Node)) {
                setIsPaymentTypeDropdownOpen(false);
            }
            if (bankRef.current && !bankRef.current.contains(event.target as Node)) {
                setIsBankDropdownOpen(false);
            }
            if (branchRef.current && !branchRef.current.contains(event.target as Node)) {
                setIsBranchDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value, type, checked } = e.target as HTMLInputElement;
        setFormData(prev => ({
            ...prev,
            [id]: type === 'checkbox' ? checked : value
        }));
    };

    const handleStatusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            status: e.target.checked ? 'Active' : 'In-Active'
        }));
    };

    const handleVendorSelect = (option: string) => {
        setFormData(prev => ({ ...prev, vendor: option }));
        setVendorSearchTerm(option);
        setIsVendorDropdownOpen(false);
    };

    const handlePaymentTypeSelect = (option: VendorPaymentData['paymentType']) => {
        setFormData(prev => ({ ...prev, paymentType: option }));
        setPaymentTypeSearchTerm(option);
        setIsPaymentTypeDropdownOpen(false);

        setFormData(prev => ({
            ...prev,
            amount: '',
            creditAmount: '',
            bank: '',
            branch: '',
            chequeNo: '',
            chequeDate: '',
            chequeCashDate: '',
        }));
        setBankSearchTerm('');
        setBranchSearchTerm('');
    };

    const handleBankSelect = (option: string) => {
        setFormData(prev => ({ ...prev, bank: option }));
        setBankSearchTerm(option);
        setIsBankDropdownOpen(false);
        setFormData(prev => ({ ...prev, branch: '' })); 
        setBranchSearchTerm('');
    };

    const handleBranchSelect = (option: string) => {
        setFormData(prev => ({ ...prev, branch: option }));
        setBranchSearchTerm(option);
        setIsBranchDropdownOpen(false);
    };

    const validateForm = () => {
        const errors: string[] = [];

        if (!formData.grn.trim()) {
            errors.push("GRN is required.");
        }
        if (!formData.vendor.trim()) {
            errors.push("Vendor is required.");
        }
        if (!formData.paymentType) {
            errors.push("Payment Type is required.");
        }
        if (!formData.paymentDate) {
            errors.push("Payment Date is required.");
        }

        if (formData.paymentType === 'CASH' || formData.paymentType === 'RETURN' || formData.paymentType === 'ADVANCE PAYMENT') {
            if (formData.amount === '' || formData.amount <= 0) {
                errors.push("Amount must be a positive number for this payment type.");
            }
        } else if (formData.paymentType === 'CREDIT') {
            if (formData.creditAmount === '' || formData.creditAmount <= 0) {
                errors.push("Credit Amount must be a positive number for Credit payment type.");
            }
        } else if (formData.paymentType === 'BANK TRANSFER' || formData.paymentType === 'CHEQUE') {
            if (!formData.bank.trim()) {
                errors.push("Bank is required for Bank Transfer/Cheque payments.");
            }
            if (!formData.branch.trim()) {
                errors.push("Branch is required for Bank Transfer/Cheque payments.");
            }
            if (formData.amount === '' || formData.amount <= 0) {
                errors.push("Amount must be a positive number for Bank Transfer/Cheque payments.");
            }
        }

        if (formData.paymentType === 'CHEQUE') {
            if (!formData.chequeNo.trim()) {
                errors.push("Cheque No is required for Cheque payments.");
            }
            if (!formData.chequeDate) {
                errors.push("Cheque Date is required for Cheque payments.");
            }
            if (!formData.chequeCashDate) {
                errors.push("Cheque Cash Date is required for Cheque payments.");
            }
        }

        if (errors.length > 0) {
            errors.forEach(error => {
                toast({
                    title: "Validation Error",
                    description: error,
                    variant: "destructive",
                    duration: 3000,
                });
            });
            return false;
        }
        return true;
    };

    const handleAction = (actionType: 'save' | 'saveAndNew' | 'allocate') => {
        if (!validateForm()) {
            return;
        }

        const dataToSave: VendorPaymentData = {
            ...formData,
            amount: typeof formData.amount === 'string' ? parseFloat(formData.amount) : formData.amount,
            creditAmount: typeof formData.creditAmount === 'string' ? parseFloat(formData.creditAmount) : formData.creditAmount,
        };

        if (actionType === 'save') {
            onSave(dataToSave);
        } else if (actionType === 'saveAndNew') {
            onSaveAndNew(dataToSave);
        } else if (actionType === 'allocate') {
            onAllocatePayment(dataToSave);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '102%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Vendor Payment</h1>

            <form onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="grn" className="block text-sm font-medium text-gray-700 mb-1">
                            GRN<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="grn"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.grn}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="relative" ref={vendorRef}>
                        <label htmlFor="vendor" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Vendor<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsVendorDropdownOpen(!isVendorDropdownOpen);
                                if (!isVendorDropdownOpen) {
                                    setVendorSearchTerm('');
                                }
                            }}
                        >
                            <span>{formData.vendor || "Select Vendor"}</span>
                            <svg
                                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isVendorDropdownOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        {isVendorDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Vendor..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={vendorSearchTerm}
                                    onChange={(e) => setVendorSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredVendorOptions.length > 0 ? (
                                    filteredVendorOptions.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleVendorSelect(option)}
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

                    <div className="relative" ref={paymentTypeRef}>
                        <label htmlFor="paymentType" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Payment Type<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsPaymentTypeDropdownOpen(!isPaymentTypeDropdownOpen);
                                if (!isPaymentTypeDropdownOpen) {
                                    setPaymentTypeSearchTerm('');
                                }
                            }}
                        >
                            <span>{formData.paymentType || "Select Payment Type"}</span>
                            <svg
                                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isPaymentTypeDropdownOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        {isPaymentTypeDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Payment Type..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={paymentTypeSearchTerm}
                                    onChange={(e) => setPaymentTypeSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredPaymentTypeOptions.length > 0 ? (
                                    filteredPaymentTypeOptions.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handlePaymentTypeSelect(option)}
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
                        <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Payment Date<span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                id="paymentDate"
                                className="mt-1 block w-full px-3 py-2 pr-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.paymentDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {(formData.paymentType === 'CASH' || formData.paymentType === 'RETURN' || formData.paymentType === 'ADVANCE PAYMENT') && (
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                                {formData.paymentType === 'RETURN' ? 'Return Amount' : 'Amount'}<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                id="amount"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                                min="0.01" // Ensure positive amount
                                step="0.01"
                            />
                        </div>
                    )}

                    {formData.paymentType === 'CREDIT' && (
                        <div>
                            <label htmlFor="creditAmount" className="block text-sm font-medium text-gray-700 mb-1">
                                Credit Amount<span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                id="creditAmount"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.creditAmount}
                                onChange={handleChange}
                                required
                                min="0.01" // Ensure positive amount
                                step="0.01"
                            />
                        </div>
                    )}

                    {(formData.paymentType === 'BANK TRANSFER' || formData.paymentType === 'CHEQUE') && (
                        <>
                            <div className="relative" ref={bankRef}>
                                <label htmlFor="bank" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Bank<span className="text-red-500">*</span>
                                </label>
                                <div
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                                    onClick={() => {
                                        setIsBankDropdownOpen(!isBankDropdownOpen);
                                        if (!isBankDropdownOpen) {
                                            setBankSearchTerm('');
                                        }
                                    }}
                                >
                                    <span>{formData.bank || "Select Bank"}</span>
                                    <svg
                                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isBankDropdownOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </div>
                                {isBankDropdownOpen && (
                                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                        <input
                                            type="text"
                                            placeholder="Search Bank..."
                                            className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            value={bankSearchTerm}
                                            onChange={(e) => setBankSearchTerm(e.target.value)}
                                            onClick={(e) => e.stopPropagation()}
                                            autoFocus
                                        />
                                        {filteredBankOptions.length > 0 ? (
                                            filteredBankOptions.map((option, index) => (
                                                <div
                                                    key={index}
                                                    className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                                    onClick={() => handleBankSelect(option)}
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

                            <div className="relative" ref={branchRef}>
                                <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Branch<span className="text-red-500">*</span>
                                </label>
                                <div
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                                    onClick={() => {
                                        setIsBranchDropdownOpen(!isBranchDropdownOpen);
                                        if (!isBranchDropdownOpen) {
                                            setBranchSearchTerm('');
                                        }
                                    }}
                                >
                                    <span>{formData.branch || "Select Branch"}</span>
                                    <svg
                                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isBranchDropdownOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </div>
                                {isBranchDropdownOpen && (
                                    <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                        <input
                                            type="text"
                                            placeholder="Search Branch..."
                                            className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            value={branchSearchTerm}
                                            onChange={(e) => setBranchSearchTerm(e.target.value)}
                                            onClick={(e) => e.stopPropagation()}
                                            autoFocus
                                        />
                                        {filteredBranchOptions.length > 0 ? (
                                            filteredBranchOptions.map((option, index) => (
                                                <div
                                                    key={index}
                                                    className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                                    onClick={() => handleBranchSelect(option)}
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

                            {formData.paymentType === 'BANK TRANSFER' && (
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                                        Amount<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        id="amount"
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        required
                                        min="0.01"
                                        step="0.01"
                                    />
                                </div>
                            )}
                        </>
                    )}

                    {formData.paymentType === 'CHEQUE' && (
                        <>
                            <div>
                                <label htmlFor="chequeNo" className="block text-sm font-medium text-gray-700 mb-1">
                                    Cheque No<span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="chequeNo"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={formData.chequeNo}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="chequeDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Cheque Date<span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        id="chequeDate"
                                        className="mt-1 block w-full px-3 py-2 pr-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={formData.chequeDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="chequeCashDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Cheque Cash Date<span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        id="chequeCashDate"
                                        className="mt-1 block w-full px-3 py-2 pr-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={formData.chequeCashDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                                    Amount<span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    id="amount"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                    min="0.01"
                                    step="0.01"
                                />
                            </div>
                        </>
                    )}
                </div>

                <div className="mb-6"> {/* Removed col-span-full as it's outside the grid */}
                    <label htmlFor="paymentNote" className="block text-sm font-medium text-gray-700 mb-1">
                        Payment Note
                    </label>
                    <textarea
                        id="paymentNote"
                        rows={4}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-y"
                        value={formData.paymentNote}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div className="flex items-center relative bottom-2">
                    <input
                        type="checkbox"
                        id="status"
                        checked={formData.status === 'Active'}
                        onChange={handleStatusChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="status" className="ml-2 block text-sm font-medium text-gray-700"> {/* Added font-medium */}
                        Status
                    </label>
                </div>

                <div className="flex justify-start space-x-4 mt-2"> 
                    <button
                        type="submit"
                        onClick={() => handleAction('save')}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm inline-flex items-center"
                    >
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={onBack}
                        className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md shadow-sm inline-flex items-center"
                    >
                        Back
                    </button>
                    <button
                        type="button"
                        onClick={() => handleAction('saveAndNew')}
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm inline-flex items-center"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Save & New
                    </button>
                    <button
                        type="button"
                        onClick={() => handleAction('allocate')}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm inline-flex items-center"
                    >
                        <Save className="w-5 h-5 mr-2" />
                        Allocate Payment
                    </button>
                </div>
            </form>
        </div>
    );
};

export default VendorPaymentForm;
