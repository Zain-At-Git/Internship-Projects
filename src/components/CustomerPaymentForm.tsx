import React, { useState, useEffect, useRef } from 'react';
import { toast } from '@/hooks/use-toast';
import { Calendar as CalendarIcon } from 'lucide-react';

interface CustomerPaymentData {
    billInvoiceNo: string;
    customer: string;
    paymentType: 'CASH' | 'CHEQUE' | 'BANK TRANSFER' | '';
    paymentDate: string;
    bank: string;
    branch: string;
    chequeNo: string;
    chequeDate: string;
    chequeCashDate: string;
    amount: number | '';
    status: 'Active' | 'In-Active'; // Status remains 'Active' | 'In-Active'
    paymentNote: string;
}

interface CustomerPaymentFormProps {
    onSave: (paymentData: CustomerPaymentData) => void;
    onSaveAndNew: (paymentData: CustomerPaymentData) => void;
    onAllocatePayment: (paymentData: CustomerPaymentData) => void;
    onBack: () => void;
}

const CustomerPaymentForm: React.FC<CustomerPaymentFormProps> = ({ onSave, onSaveAndNew, onAllocatePayment, onBack }) => {
    const [formData, setFormData] = useState<CustomerPaymentData>({
        billInvoiceNo: '',
        customer: '',
        paymentType: '',
        paymentDate: '',
        bank: '',
        branch: '',
        chequeNo: '',
        chequeDate: '',
        chequeCashDate: '',
        amount: '',
        status: 'Active', // Default to Active
        paymentNote: '',
    });

    // State for Bill/Invoice No dropdown
    const [isBillInvoiceDropdownOpen, setIsBillInvoiceDropdownOpen] = useState(false);
    const [billInvoiceSearchTerm, setBillInvoiceSearchTerm] = useState('');
    const billInvoiceRef = useRef<HTMLDivElement>(null);

    // State for Customer dropdown
    const [isCustomerDropdownOpen, setIsCustomerDropdownOpen] = useState(false);
    const [customerSearchTerm, setCustomerSearchTerm] = useState('');
    const customerRef = useRef<HTMLDivElement>(null);

    // State for Payment Type dropdown
    const [isPaymentTypeDropdownOpen, setIsPaymentTypeDropdownOpen] = useState(false);
    const [paymentTypeSearchTerm, setPaymentTypeSearchTerm] = useState('');
    const paymentTypeRef = useRef<HTMLDivElement>(null);

    // State for Bank dropdown
    const [isBankDropdownOpen, setIsBankDropdownOpen] = useState(false);
    const [bankSearchTerm, setBankSearchTerm] = useState('');
    const bankRef = useRef<HTMLDivElement>(null);

    // State for Branch dropdown
    const [isBranchDropdownOpen, setIsBranchDropdownOpen] = useState(false);
    const [branchSearchTerm, setBranchSearchTerm] = useState('');
    const branchRef = useRef<HTMLDivElement>(null);

    // Example options data (replace with your actual data sources)
    const deliveryOrderOptions = [
        "DO20250716271",
        "DO20250708257",
        "DO20250708256",
        "DO-202504287",
        "DO20250415212",
        "DO20250415211",
        "INV-001",
        "INV-002",
        "INV-003",
    ];

    const customerOptions = [
        "Customer 1",
        "Customer 2",
        "Customer 3",
        "Customer 4",
        "Customer 5",
        "ABC Corp",
        "XYZ Ltd",
        "PQR Solutions"
    ];

    const paymentTypeOptions: ('CASH' | 'CHEQUE' | 'BANK TRANSFER')[] = [
        "BANK TRANSFER",
        "CHEQUE",
        "CASH",
    ];

    const bankOptions = [
        "Habib Bank Limited (HBL)",
        "United Bank Limited (UBL)",
        "Meezan Bank Limited",
        "National Bank of Pakistan (NBP)",
        "Allied Bank Limited (ABL)",
        "Bank Alfalah Limited",
        "JS Bank Limited",
        "Bank Al Habib Limited"
    ];

    const branchOptions = [
        "Main Branch, Lahore",
        "Defence Branch, Karachi",
        "Model Town Branch, Lahore",
        "Blue Area Branch, Islamabad",
        "Gulberg Branch, Lahore",
        "Saddar Branch, Rawalpindi",
        "Shahrah-e-Faisal Branch, Karachi",
        "Liberty Market Branch, Lahore"
    ];

    // Filtered options based on search terms
    const filteredBillInvoiceOptions = deliveryOrderOptions.filter(option =>
        option.toLowerCase().includes(billInvoiceSearchTerm.toLowerCase())
    );

    const filteredCustomerOptions = customerOptions.filter(option =>
        option.toLowerCase().includes(customerSearchTerm.toLowerCase())
    );

    const filteredPaymentTypeOptions = paymentTypeOptions.filter(option =>
        option.toLowerCase().includes(paymentTypeSearchTerm.toLowerCase())
    );

    const filteredBankOptions = bankOptions.filter(option =>
        option.toLowerCase().includes(bankSearchTerm.toLowerCase())
    );

    const filteredBranchOptions = branchOptions.filter(option =>
        option.toLowerCase().includes(branchSearchTerm.toLowerCase())
    );

    // Handle clicks outside dropdowns to close them
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (billInvoiceRef.current && !billInvoiceRef.current.contains(event.target as Node)) {
                setIsBillInvoiceDropdownOpen(false);
            }
            if (customerRef.current && !customerRef.current.contains(event.target as Node)) {
                setIsCustomerDropdownOpen(false);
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

    // Modified handleStatusChange for a single checkbox
    const handleStatusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            status: e.target.checked ? 'Active' : 'In-Active'
        }));
    };

    // Handlers for selecting options from custom dropdowns
    const handleBillInvoiceSelect = (option: string) => {
        setFormData(prev => ({ ...prev, billInvoiceNo: option }));
        setBillInvoiceSearchTerm(option); // Update search term to selected value for display
        setIsBillInvoiceDropdownOpen(false);
    };

    const handleCustomerSelect = (option: string) => {
        setFormData(prev => ({ ...prev, customer: option }));
        setCustomerSearchTerm(option);
        setIsCustomerDropdownOpen(false);
    };

    const handlePaymentTypeSelect = (option: 'CASH' | 'CHEQUE' | 'BANK TRANSFER') => {
        setFormData(prev => ({ ...prev, paymentType: option }));
        setPaymentTypeSearchTerm(option);
        setIsPaymentTypeDropdownOpen(false);
    };

    const handleBankSelect = (option: string) => {
        setFormData(prev => ({ ...prev, bank: option }));
        setBankSearchTerm(option);
        setIsBankDropdownOpen(false);
    };

    const handleBranchSelect = (option: string) => {
        setFormData(prev => ({ ...prev, branch: option }));
        setBranchSearchTerm(option);
        setIsBranchDropdownOpen(false);
    };


    useEffect(() => {
        if (formData.paymentType === 'CASH') {
            setFormData(prev => ({
                ...prev,
                bank: '',
                branch: '',
                chequeNo: '',
                chequeDate: '',
                chequeCashDate: '',
            }));
            setBankSearchTerm(''); // Clear bank search term
            setBranchSearchTerm(''); // Clear branch search term
        }
    }, [formData.paymentType]);

    const validateForm = () => {
        const requiredFields: (keyof CustomerPaymentData)[] = ['customer', 'paymentType', 'paymentDate', 'amount'];

        for (const field of requiredFields) {
            if (!formData[field]) {
                toast({
                    title: "Validation Error",
                    description: `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1').trim()} is a required field.`,
                    variant: "destructive",
                    duration: 3000,
                });
                return false;
            }
        }

        if (typeof formData.amount === 'string' && parseFloat(formData.amount) <= 0) {
            toast({
                title: "Validation Error",
                description: "Amount must be a positive number.",
                variant: "destructive",
                duration: 3000,
            });
            return false;
        }

        if (formData.paymentType === 'CHEQUE' || formData.paymentType === 'BANK TRANSFER') {
            if (!formData.bank) {
                toast({
                    title: "Validation Error",
                    description: "Bank is required for Cheque/Bank Transfer payments.",
                    variant: "destructive",
                    duration: 3000,
                });
                return false;
            }
            if (!formData.branch) {
                toast({
                    title: "Validation Error",
                    description: "Branch is required for Cheque/Bank Transfer payments.",
                    variant: "destructive",
                    duration: 3000,
                });
                return false;
            }
        }
        if (formData.paymentType === 'CHEQUE' && !formData.chequeNo) {
            toast({
                title: "Validation Error",
                description: "Cheque No is required for Cheque payments.",
                variant: "destructive",
                duration: 3000,
            });
            return false;
        }

        return true;
    };

    const handleAction = (actionType: 'save' | 'saveAndNew' | 'allocate') => {
        if (!validateForm()) {
            return;
        }

        const dataToSave: CustomerPaymentData = {
            ...formData,
            amount: typeof formData.amount === 'string' ? parseFloat(formData.amount) : formData.amount,
        };

        if (actionType === 'save') {
            onSave(dataToSave);
            toast({
                title: "Success!",
                description: "Customer Payment saved successfully.",
                variant: "default",
                duration: 2000,
            });
        } else if (actionType === 'saveAndNew') {
            onSaveAndNew(dataToSave);
            toast({
                title: "Success!",
                description: "Customer Payment saved and new form prepared.",
                variant: "default",
                duration: 2000,
            });

            setFormData({
                billInvoiceNo: '',
                customer: '',
                paymentType: '',
                paymentDate: '',
                bank: '',
                branch: '',
                chequeNo: '',
                chequeDate: '',
                chequeCashDate: '',
                amount: '',
                status: 'Active',
                paymentNote: '',
            });

            setBillInvoiceSearchTerm('');
            setCustomerSearchTerm('');
            setPaymentTypeSearchTerm('');
            setBankSearchTerm(''); // Clear bank search term for new form
            setBranchSearchTerm(''); // Clear branch search term for new form

        } else if (actionType === 'allocate') {
            onAllocatePayment(dataToSave);
            toast({
                title: "Success!",
                description: "Customer Payment allocated successfully.",
                variant: "default",
                duration: 2000,
            });
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Create New Customer Payment</h1>

            <form onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="relative" ref={billInvoiceRef}>
                        <label htmlFor="billInvoiceNo" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Bill/Invoice No
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsBillInvoiceDropdownOpen(!isBillInvoiceDropdownOpen);
                                if (!isBillInvoiceDropdownOpen) {
                                    setBillInvoiceSearchTerm(''); // Clear search when opening
                                }
                            }}
                        >
                            <span>{formData.billInvoiceNo || "Select Bill/Invoice No"}</span>
                            <svg
                                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isBillInvoiceDropdownOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        {isBillInvoiceDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Bill/Invoice No..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={billInvoiceSearchTerm}
                                    onChange={(e) => setBillInvoiceSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredBillInvoiceOptions.length > 0 ? (
                                    filteredBillInvoiceOptions.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleBillInvoiceSelect(option)}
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

                    {/* Customer Custom Dropdown */}
                    <div className="relative" ref={customerRef}>
                        <label htmlFor="customer" className="block text-sm font-medium text-gray-700 mb-1">
                            Customer<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsCustomerDropdownOpen(!isCustomerDropdownOpen);
                                if (!isCustomerDropdownOpen) {
                                    setCustomerSearchTerm(''); // Clear search when opening
                                }
                            }}
                        >
                            <span>{formData.customer || "Select Customer"}</span>
                            <svg
                                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isCustomerDropdownOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                        {isCustomerDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Customer..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={customerSearchTerm}
                                    onChange={(e) => setCustomerSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredCustomerOptions.length > 0 ? (
                                    filteredCustomerOptions.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleCustomerSelect(option)}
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

                    {/* Payment Type Custom Dropdown */}
                    <div className="relative" ref={paymentTypeRef}>
                        <label htmlFor="paymentType" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Payment Type<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsPaymentTypeDropdownOpen(!isPaymentTypeDropdownOpen);
                                if (!isPaymentTypeDropdownOpen) {
                                    setPaymentTypeSearchTerm(''); // Clear search when opening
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
                                className="mt-1 block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.paymentDate}
                                onChange={handleChange}
                                required
                            />
                            <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        </div>
                    </div>

                    {(formData.paymentType === 'CHEQUE' || formData.paymentType === 'BANK TRANSFER') && (
                        <>
                            {/* Select Bank Custom Dropdown */}
                            <div className="relative" ref={bankRef}>
                                <label htmlFor="bank" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Bank<span className="text-red-500">*</span>
                                </label>
                                <div
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                                    onClick={() => {
                                        setIsBankDropdownOpen(!isBankDropdownOpen);
                                        if (!isBankDropdownOpen) {
                                            setBankSearchTerm(''); // Clear search when opening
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

                            {/* Select Branch Custom Dropdown */}
                            <div className="relative" ref={branchRef}>
                                <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Branch<span className="text-red-500">*</span>
                                </label>
                                <div
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                                    onClick={() => {
                                        setIsBranchDropdownOpen(!isBranchDropdownOpen);
                                        if (!isBranchDropdownOpen) {
                                            setBranchSearchTerm(''); // Clear search when opening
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
                                    Cheque Date
                                </label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        id="chequeDate"
                                        className="mt-1 block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={formData.chequeDate}
                                        onChange={handleChange}
                                    />
                                    <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="chequeCashDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Cheque Cash Date
                                </label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        id="chequeCashDate"
                                        className="mt-1 block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={formData.chequeCashDate}
                                        onChange={handleChange}
                                    />
                                    <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                </div>
                            </div>
                        </>
                    )}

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
                            min="0"
                        />
                    </div>

                    {/* Status Checkbox */}
                    <div className="flex flex-col justify-end">
                        <label htmlFor="statusActiveCheckbox" className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                        </label>
                        <div className="mt-1 flex items-center h-full">
                            <input
                                type="checkbox"
                                id="statusActiveCheckbox"
                                name="status"
                                checked={formData.status === 'Active'}
                                onChange={handleStatusChange}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" // Use rounded for checkbox
                            />
                            <label htmlFor="statusActiveCheckbox" className="ml-2 text-sm font-medium text-gray-700">
                                Active
                            </label>
                        </div>
                    </div>
                </div>

                <div className="mb-6">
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

                <div className="flex justify-start space-x-4 mt-6">
                    <button
                        type="button"
                        onClick={() => handleAction('allocate')}
                        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Allocate Payment
                    </button>
                    <button
                        type="button"
                        onClick={() => handleAction('saveAndNew')}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Save & New
                    </button>
                    <button
                        type="button"
                        onClick={() => handleAction('save')}
                        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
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

export default CustomerPaymentForm;