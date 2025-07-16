import React, { useState, useEffect } from 'react';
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
    status: 'Active' | 'In-Active';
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
        status: 'Active', 
        paymentNote: '',
    });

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
            status: e.target.value as 'Active' | 'In-Active'
        }));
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
            // Reset form for new entry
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
                    <div>
                        <label htmlFor="billInvoiceNo" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Bill/Invoice No
                        </label>
                        <select
                            id="billInvoiceNo"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.billInvoiceNo}
                            onChange={handleChange}
                        >
                            <option value="">Select Bill/Invoice No</option>
                            <option value="INV-001">INV-001</option>
                            <option value="INV-002">INV-002</option>
                            <option value="INV-003">INV-003</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="customer" className="block text-sm font-medium text-gray-700 mb-1">
                            Customer<span className="text-red-500">*</span>
                        </label>
                        <select
                            id="customer"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.customer}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Customer</option>
                            <option value="Customer 1">Customer 1</option>
                            <option value="Customer 2">Customer 2</option>
                            <option value="Customer 3">Customer 3</option>
                            <option value="Customer 4">Customer 4</option>
                            <option value="Customer 5">Customer 5</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="paymentType" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Payment Type<span className="text-red-500">*</span>
                        </label>
                        <select
                            id="paymentType"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.paymentType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Payment Type</option>
                            <option value="BANK TRANSFER">BANK TRANSFER</option>
                            <option value="CHEQUE">CHEQUE</option>
                            <option value="CASH">CASH</option>
                        </select>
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
                            <div>
                                <label htmlFor="bank" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Bank<span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="bank"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={formData.bank}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Bank</option>
                                    <option value="Habib Bank">Habib Bank</option>
                                    <option value="United Bank">United Bank</option>
                                    <option value="Meezan Bank">Meezan Bank</option>
                                </select>
                            </div>
                            
                            <div>
                                <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
                                    Select Branch<span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="branch"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    value={formData.branch}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Branch</option>
                                    <option value="Rana Ijaz Ahmad">Rana Ijaz Ahmad</option>
                                    <option value="SA Trader">SA Trader</option>
                                    <option value="Main Branch">Main Branch</option>
                                </select>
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

                    <div className="flex flex-col justify-end"> 
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                        </label>
                        <div className="mt-1 flex items-center space-x-4 h-full">
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="statusActive"
                                    name="status"
                                    value="Active"
                                    checked={formData.status === 'Active'}
                                    onChange={handleStatusChange}
                                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <label htmlFor="statusActive" className="ml-2 text-sm font-medium text-gray-700">
                                    Active
                                </label>
                            </div>
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="statusInActive"
                                    name="status"
                                    value="In-Active"
                                    checked={formData.status === 'In-Active'}
                                    onChange={handleStatusChange}
                                    className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                />
                                <label htmlFor="statusInActive" className="ml-2 text-sm font-medium text-gray-700">
                                    In-Active
                                </label>
                            </div>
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