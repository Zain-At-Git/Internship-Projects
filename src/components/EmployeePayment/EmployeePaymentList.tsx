import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Interface for the payment data
interface Payment {
    sr: number;
    employee: string;
    paymentType: string;
    paymentDate: string;
    bank: string;
    branch: string;
    amount: number;
    status: 'Paid' | 'Pending';
}

const initialPayments: Payment[] = [
    { sr: 1, employee: 'John Doe', paymentType: 'Salary', paymentDate: '2024-07-25', bank: 'Chase', branch: 'Main St', amount: 3500, status: 'Paid' },
    { sr: 2, employee: 'Jane Smith', paymentType: 'Bonus', paymentDate: '2024-07-28', bank: 'Wells Fargo', branch: 'Elm St', amount: 500, status: 'Paid' },
    { sr: 3, employee: 'Peter Jones', paymentType: 'Salary', paymentDate: '2024-07-30', bank: 'Bank of America', branch: 'Oak St', amount: 4200, status: 'Pending' },
    { sr: 4, employee: 'Mary Williams', paymentType: 'Commission', paymentDate: '2024-07-29', bank: 'Chase', branch: 'Main St', amount: 750, status: 'Paid' },
    { sr: 5, employee: 'David Brown', paymentType: 'Salary', paymentDate: '2024-07-25', bank: 'PNC', branch: 'Pine St', amount: 3800, status: 'Paid' },
    { sr: 6, employee: 'Laura Davis', paymentType: 'Bonus', paymentDate: '2024-07-31', bank: 'Wells Fargo', branch: 'Elm St', amount: 200, status: 'Pending' },
];

const EmployeePaymentList = () => {
    const navigate = useNavigate();

    const [payments, setPayments] = useState(initialPayments);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: keyof Payment | null; direction: 'ascending' | 'descending' }>({ key: null, direction: 'ascending' });

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [paymentToDelete, setPaymentToDelete] = useState<number | null>(null);

    // Filter payments based on search term
    const filteredPayments = useMemo(() => {
        return payments.filter(payment =>
            Object.values(payment).some(val =>
                String(val).toLowerCase().includes(searchTerm.toLowerCase())
            )
        );
    }, [payments, searchTerm]);

    // Sort payments based on sortConfig
    const sortedPayments = useMemo(() => {
        const sortableItems = [...filteredPayments];
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (typeof aValue === 'string' && typeof bValue === 'string') {
                    return sortConfig.direction === 'ascending'
                        ? aValue.localeCompare(bValue)
                        : bValue.localeCompare(aValue);
                }
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    return sortConfig.direction === 'ascending'
                        ? aValue - bValue
                        : bValue - aValue;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredPayments, sortConfig]);

    const requestSort = (key: keyof Payment) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const totalPages = Math.ceil(sortedPayments.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedPayments.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const handleAddNewPaymentClick = () => {
        navigate('/employeepayment/create');
    };

    const handleDeleteClick = (sr: number) => {
        setPaymentToDelete(sr);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (paymentToDelete !== null) {
            setPayments(payments.filter(payment => payment.sr !== paymentToDelete));
            if (currentPage > Math.ceil((payments.length - 1) / itemsPerPage)) {
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setPaymentToDelete(null);
            console.log(`Payment with SR: ${paymentToDelete} deleted.`);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setPaymentToDelete(null);
    };

    const getSortIcon = (key: keyof Payment) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'ascending' ? (
            <ChevronUp className="ml-1 w-3 h-3" />
        ) : (
            <ChevronDown className="ml-1 w-3 h-3" />
        );
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Employee Payment List</h1>
                    <p className="text-gray-500">Manage your employee payments</p>
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewPaymentClick}
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Employee Payment
                </button>
            </div>

            {/* Controls Section */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-2">
                    <span>Show per page :</span>
                    <select
                        className="border border-gray-300 rounded-md p-2"
                        value={itemsPerPage}
                        onChange={(e) => {
                            setItemsPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="25">25</option>
                    </select>
                    <span>entries</span>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="flex space-x-2">
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100">
                            <FileText className="w-5 h-5 text-red-500" />
                        </button>
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100">
                            <FileSpreadsheet className="w-5 h-5 text-green-600" />
                        </button>
                        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-100">
                            <Printer className="w-5 h-5 text-blue-500" />
                        </button>
                    </div>
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="border border-gray-300 rounded-md pl-3 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Sr #', 'Employee', 'Payment Type', 'Payment Date', 'Bank', 'Branch', 'Amount', 'Status'].map((header) => (
                                <th
                                    key={header}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => requestSort(header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr') as keyof Payment)}
                                >
                                    <div className="flex items-center">
                                        {header}
                                        {getSortIcon(header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr') as keyof Payment)}
                                    </div>
                                </th>
                            ))}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {currentItems.length > 0 ? (
                            currentItems.map((payment) => (
                                <tr key={payment.sr} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{payment.employee}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.paymentType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.paymentDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.bank}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.branch}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        ${payment.amount.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${payment.status === 'Paid' ? 'bg-green-500' : 'bg-red-500'}
                                            `}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(payment.sr)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="px-6 py-12 text-center text-sm text-gray-500">
                                    No payments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Section - Updated to match AcademicSubjectList */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedPayments.length)} of {sortedPayments.length} entries
                </div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            onClick={() => paginate(page)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                currentPage === page
                                    ? 'z-10 bg-indigo-600 border-indigo-600 text-white'
                                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                        Next
                    </button>
                </nav>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">Confirm Deletion</h2>
                            <button onClick={cancelDelete} className="text-gray-400 hover:text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-gray-600 mb-6">Are you sure you want to delete this payment record? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-3">
                            <button
                                className="px-5 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold"
                                onClick={cancelDelete}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold"
                                onClick={confirmDelete}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployeePaymentList;