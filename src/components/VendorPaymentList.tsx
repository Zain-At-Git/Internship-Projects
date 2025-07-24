import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VendorPaymentItem {
    sr: number;
    vendor: string;
    paymentType: 'CASH' | 'CHEQUE' | 'BANK TRANSFER';
    paymentDate: string;
    bank?: string;
    branch?: string;
    amount: number;
    status: 'Active' | 'In-Active';
}

const initialVendorPayments: VendorPaymentItem[] = [
    { sr: 1, vendor: 'Vendor A', paymentType: 'BANK TRANSFER', paymentDate: '15-July-2025', bank: 'Allied Bank', branch: 'Main Branch', amount: 5500.00, status: 'Active' },
    { sr: 2, vendor: 'Vendor B', paymentType: 'CASH', paymentDate: '14-July-2025', amount: 1200.00, status: 'Active' },
    { sr: 3, vendor: 'Vendor C', paymentType: 'CHEQUE', paymentDate: '10-July-2025', bank: 'Habib Bank', branch: 'Shahra-e-Faisal', amount: 8750.50, status: 'Active' },
    { sr: 4, vendor: 'Vendor A', paymentType: 'CASH', paymentDate: '09-July-2025', amount: 300.00, status: 'In-Active' },
    { sr: 5, vendor: 'Vendor D', paymentType: 'BANK TRANSFER', paymentDate: '05-July-2025', bank: 'Bank Al Habib', branch: 'Defense Branch', amount: 15000.00, status: 'Active' },
    { sr: 6, vendor: 'Vendor B', paymentType: 'CHEQUE', paymentDate: '01-July-2025', bank: 'Meezan Bank', branch: 'Gulberg', amount: 2500.00, status: 'Active' },
    { sr: 7, vendor: 'Vendor E', paymentType: 'CASH', paymentDate: '28-June-2025', amount: 4000.00, status: 'Active' },
    { sr: 8, vendor: 'Vendor F', paymentType: 'BANK TRANSFER', paymentDate: '20-June-2025', bank: 'United Bank', branch: 'Garden Town', amount: 7200.00, status: 'Active' },
    { sr: 9, vendor: 'Vendor C', paymentType: 'CASH', paymentDate: '18-June-2025', amount: 950.00, status: 'In-Active' },
    { sr: 10, vendor: 'Vendor D', paymentType: 'CHEQUE', paymentDate: '12-June-2025', bank: 'Habib Bank', branch: 'Model Town', amount: 11000.00, status: 'Active' },
];

const VendorPaymentList = () => {
    const navigate = useNavigate();

    const [vendorPayments, setVendorPayments] = useState(initialVendorPayments);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'ascending' });

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [paymentToDelete, setPaymentToDelete] = useState<number | null>(null);

    const filteredVendorPayments = vendorPayments.filter(paymentItem => {
        return Object.values(paymentItem).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    const sortedVendorPayments = useMemo(() => {
        const sortableItems = [...filteredVendorPayments];
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key as keyof typeof a];
                const bValue = b[sortConfig.key as keyof typeof b];

                if (typeof aValue === 'string' && typeof bValue === 'string') {
                    return sortConfig.direction === 'ascending'
                        ? aValue.localeCompare(bValue)
                        : bValue.localeCompare(aValue);
                }
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    return aValue - bValue;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredVendorPayments, sortConfig]);

    const requestSort = (key: string) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const totalPages = Math.ceil(sortedVendorPayments.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedVendorPayments.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const handleAddNewVendorPaymentClick = () => {
        navigate('/vendorpayment/create'); // Changed navigation path
    };

    const handleDeleteClick = (sr: number) => {
        setPaymentToDelete(sr);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (paymentToDelete !== null) {
            setVendorPayments(vendorPayments.filter(paymentItem => paymentItem.sr !== paymentToDelete));
            if (currentPage > Math.ceil((vendorPayments.length - 1) / itemsPerPage)) {
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setPaymentToDelete(null);
            console.log(`Vendor Payment with SR: ${paymentToDelete} deleted.`);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setPaymentToDelete(null);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Vendor Payment List</h1>
                    <p className="text-gray-500">Manage your Vendor Payments</p>
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewVendorPaymentClick}
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Vendor Payment
                </button>
            </div>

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
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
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

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Sr #', 'Vendor', 'Payment Type', 'Payment Date', 'Bank', 'Branch', 'Amount', 'Status'].map((header) => (
                                <th
                                    key={header}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => requestSort(header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr').replace('vendor', 'vendor'))}
                                >
                                    <div className="flex items-center">
                                        {header}
                                        {sortConfig.key === header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr').replace('vendor', 'vendor') && (
                                            sortConfig.direction === 'ascending' ? (
                                                <ChevronUp className="ml-1 w-3 h-3" />
                                            ) : (
                                                <ChevronDown className="ml-1 w-3 h-3" />
                                            )
                                        )}
                                    </div>
                                </th>
                            ))}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {currentItems.length > 0 ? (
                            currentItems.map((paymentItem) => (
                                <tr key={paymentItem.sr}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.vendor}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.paymentType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.paymentDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.bank || '-'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.branch || '-'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{paymentItem.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${paymentItem.status === 'Active'
                                                    ? 'bg-green-500'
                                                    : 'bg-red-500'
                                                }
                                            `}
                                        >
                                            {paymentItem.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(paymentItem.sr)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="px-6 py-4 text-center text-sm text-gray-500">
                                    No vendor payments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedVendorPayments.length)} of {sortedVendorPayments.length} entries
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
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === page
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

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Deletion</h2>
                        <p className="text-gray-700 mb-6">Are you sure you want to delete this item? This action cannot be undone.</p>
                        <div className="flex justify-end space-x-4">
                            <button
                                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors"
                                onClick={cancelDelete}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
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

export default VendorPaymentList;