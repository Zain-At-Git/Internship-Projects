import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Mock data for the searchable dropdowns
const employeeOptions = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Peter Jones' },
    { id: 4, name: 'Mary Williams' },
    { id: 5, name: 'Michael Brown' },
];

const paymentTypeOptions = [
    'Bank Transfer',
    'Cash',
    'Cheque',
    'Debit Card',
    'Credit Card',
];

interface EmployeePaymentFormProps {
    /**
     * Function to be called when the form is saved.
     * @param data The form data to be saved.
     */
    onSave: (data: {
        employeeId: number | null;
        paymentType: string;
        paymentDate: string;
        amount: number | string;
        paymentNote: string;
        status: boolean;
    }) => void;
    /** Function to be called to navigate back. */
    onBack: () => void;
}

const EmployeePaymentForm: React.FC<EmployeePaymentFormProps> = ({ onSave, onBack }) => {
    // State for form fields
    const [employee, setEmployee] = useState<{ id: number | null, name: string }>({ id: null, name: '' });
    const [paymentType, setPaymentType] = useState('');
    const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
    const [amount, setAmount] = useState<number | string>('');
    const [paymentNote, setPaymentNote] = useState('');
    const [status, setStatus] = useState(false);

    // State for searchable dropdowns
    const [employeeSearchTerm, setEmployeeSearchTerm] = useState('');
    const [isEmployeeDropdownOpen, setIsEmployeeDropdownOpen] = useState(false);
    const employeeDropdownRef = useRef<HTMLDivElement>(null);

    const [paymentTypeSearchTerm, setPaymentTypeSearchTerm] = useState('');
    const [isPaymentTypeDropdownOpen, setIsPaymentTypeDropdownOpen] = useState(false);
    const paymentTypeDropdownRef = useRef<HTMLDivElement>(null);

    // Filter options based on search terms
    const filteredEmployees = employeeOptions.filter(emp =>
        emp.name.toLowerCase().includes(employeeSearchTerm.toLowerCase())
    );

    const filteredPaymentTypes = paymentTypeOptions.filter(type =>
        type.toLowerCase().includes(paymentTypeSearchTerm.toLowerCase())
    );

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                employeeDropdownRef.current && !employeeDropdownRef.current.contains(event.target as Node) &&
                paymentTypeDropdownRef.current && !paymentTypeDropdownRef.current.contains(event.target as Node)
            ) {
                setIsEmployeeDropdownOpen(false);
                setIsPaymentTypeDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Handle dropdown item selection
    const handleSelectEmployee = (selectedEmployee: { id: number, name: string }) => {
        setEmployee(selectedEmployee);
        setEmployeeSearchTerm(selectedEmployee.name);
        setIsEmployeeDropdownOpen(false);
    };

    const handleSelectPaymentType = (value: string) => {
        setPaymentType(value);
        setPaymentTypeSearchTerm(value);
        setIsPaymentTypeDropdownOpen(false);
    };

    // Form reset function for "Save & New"
    const resetForm = () => {
        setEmployee({ id: null, name: '' });
        setPaymentType('');
        setPaymentDate(new Date().toISOString().split('T')[0]);
        setAmount('');
        setPaymentNote('');
        setStatus(false);
        setEmployeeSearchTerm('');
        setPaymentTypeSearchTerm('');
        setIsEmployeeDropdownOpen(false);
        setIsPaymentTypeDropdownOpen(false);
    };

    // Handle form submission for different button types
    const handleSubmit = (saveType: 'save' | 'saveAndBack') => (e: React.FormEvent) => {
        e.preventDefault();

        // Validation check
        if (!employee.id || !paymentType || !paymentDate || !amount) {
            toast({
                title: "Validation Error",
                description: "Employee, Payment Type, Payment Date, and Amount are required.",
                variant: "destructive",
                duration: 3000,
            });
            return;
        }

        const formData = {
            employeeId: employee.id,
            paymentType,
            paymentDate,
            amount: Number(amount),
            paymentNote,
            status,
        };

        // Call the parent onSave function
        onSave(formData);

        // Handle post-save actions based on button clicked
        if (saveType === 'save') {
            resetForm();
            toast({
                title: "Success!",
                description: "Payment saved successfully. The form has been reset for a new entry.",
                variant: "default",
                duration: 2000,
            });
        } else if (saveType === 'saveAndBack') {
            onBack();
            toast({
                title: "Success!",
                description: "Payment saved successfully.",
                variant: "default",
                duration: 2000,
            });
        }
    };

    // Handle back action separately for a clean toast
    const handleBack = () => {
        onBack();
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full" style={{ maxWidth: '100%', height: '105%' }}>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Employee Payment Form</h1>

            <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Employee Dropdown */}
                    <div className="relative" ref={employeeDropdownRef}>
                        <label htmlFor="employee" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Employee<span className="text-red-500">*</span>
                        </label>
                        <div
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer flex justify-between items-center"
                            onClick={() => {
                                setIsEmployeeDropdownOpen(!isEmployeeDropdownOpen);
                                if (!isEmployeeDropdownOpen) {
                                    setEmployeeSearchTerm('');
                                }
                            }}
                        >
                            <span>{employee.name || "Select Employee"}</span>
                            {isEmployeeDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                        </div>
                        {isEmployeeDropdownOpen && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg mt-1 max-h-60 overflow-auto">
                                <input
                                    type="text"
                                    placeholder="Search Employee..."
                                    className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={employeeSearchTerm}
                                    onChange={(e) => setEmployeeSearchTerm(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                />
                                {filteredEmployees.length > 0 ? (
                                    filteredEmployees.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectEmployee(option)}
                                        >
                                            {option.name}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-3 py-2 text-gray-500">No matching options</div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Payment Type Dropdown */}
                    <div className="relative" ref={paymentTypeDropdownRef}>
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
                            <span>{paymentType || "Select Payment Type"}</span>
                            {isPaymentTypeDropdownOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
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
                                {filteredPaymentTypes.length > 0 ? (
                                    filteredPaymentTypes.map((option, index) => (
                                        <div
                                            key={index}
                                            className="px-3 py-2 cursor-pointer hover:bg-blue-100"
                                            onClick={() => handleSelectPaymentType(option)}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Payment Date */}
                    <div>
                        <label htmlFor="paymentDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Payment Date<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            id="paymentDate"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={paymentDate}
                            onChange={(e) => setPaymentDate(e.target.value)}
                            required
                        />
                    </div>

                    {/* Amount */}
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                            Amount<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            id="amount"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Payment Note */}
                <div className="mb-6">
                    <label htmlFor="paymentNote" className="block text-sm font-medium text-gray-700 mb-1">
                        Payment Note
                    </label>
                    <textarea
                        id="paymentNote"
                        rows={4}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-y"
                        value={paymentNote}
                        onChange={(e) => setPaymentNote(e.target.value)}
                    />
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
                        type="button"
                        onClick={handleSubmit('saveAndBack')}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={handleBack}
                        className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                    >
                        Back
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EmployeePaymentForm;