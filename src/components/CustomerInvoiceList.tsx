import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


interface CustomerInvoiceItem {
    sr: number;
    orderNo: string;
    orderDate: string;
    customer: string;
    orderType: 'Sales Order' | 'Web Order' | 'Retail Order';
    netAmount: number;
    status: 'Pending' | 'Paid' | 'Cancelled' | 'Finalized';
}

const initialCustomerInvoices: CustomerInvoiceItem[] = [
    { sr: 1, orderNo: 'ORD001', orderDate: '10-July-2025', customer: 'Customer A', orderType: 'Sales Order', netAmount: 1500.00, status: 'Paid' },
    { sr: 2, orderNo: 'ORD002', orderDate: '09-July-2025', customer: 'Customer B', orderType: 'Web Order', netAmount: 250.75, status: 'Pending' },
    { sr: 3, orderNo: 'ORD003', orderDate: '08-July-2025', customer: 'Customer C', orderType: 'Retail Order', netAmount: 3400.00, status: 'Finalized' },
    { sr: 4, orderNo: 'ORD004', orderDate: '07-July-2025', customer: 'Customer A', orderType: 'Sales Order', netAmount: 750.00, status: 'Paid' },
    { sr: 5, orderNo: 'ORD005', orderDate: '06-July-2025', customer: 'Customer D', orderType: 'Web Order', netAmount: 120.00, status: 'Cancelled' },
    { sr: 6, orderNo: 'ORD006', orderDate: '05-July-2025', customer: 'Customer B', orderType: 'Retail Order', netAmount: 500.00, status: 'Pending' },
    { sr: 7, orderNo: 'ORD007', orderDate: '04-July-2025', customer: 'Customer E', orderType: 'Sales Order', netAmount: 2100.50, status: 'Paid' },
    { sr: 8, orderNo: 'ORD008', orderDate: '03-July-2025', customer: 'Customer C', orderType: 'Web Order', netAmount: 890.00, status: 'Paid' },
    { sr: 9, orderNo: 'ORD009', orderDate: '02-July-2025', customer: 'Customer F', orderType: 'Retail Order', netAmount: 180.25, status: 'Pending' },
    { sr: 10, orderNo: 'ORD010', orderDate: '01-July-2025', customer: 'Customer A', orderType: 'Sales Order', netAmount: 3200.00, status: 'Finalized' },
];

const CustomerInvoiceList = () => {
    const navigate = useNavigate();

    const [customerInvoices, setCustomerInvoices] = useState(initialCustomerInvoices);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'ascending' });
    const [showFilterInputs, setShowFilterInputs] = useState(false); 
    const [customerFilter, setCustomerFilter] = useState(''); 
    const [orderTypeFilter, setOrderTypeFilter] = useState(''); 
    const [orderTypeSearchTerm, setOrderTypeSearchTerm] = useState(''); // New state for order type search
    const [showOrderTypeDropdown, setShowOrderTypeDropdown] = useState(false); // New state to toggle order type dropdown

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [invoiceToDelete, setInvoiceToDelete] = useState<number | null>(null);

    const orderTypes = useMemo(() => {
        const types = new Set(initialCustomerInvoices.map(item => item.orderType));
        return Array.from(types);
    }, []);

    const filteredOrderTypes = useMemo(() => {
        return orderTypes.filter(type =>
            type.toLowerCase().includes(orderTypeSearchTerm.toLowerCase())
        );
    }, [orderTypes, orderTypeSearchTerm]);

    const filteredCustomerInvoices = customerInvoices.filter(invoiceItem => {
        const matchesSearchTerm = Object.values(invoiceItem).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );

        const matchesCustomer = customerFilter ? invoiceItem.customer.toLowerCase().includes(customerFilter.toLowerCase()) : true;
        const matchesOrderType = orderTypeFilter ? invoiceItem.orderType === orderTypeFilter : true;

        return matchesSearchTerm && matchesCustomer && matchesOrderType;
    });

    const sortedCustomerInvoices = useMemo(() => {
        let sortableItems = [...filteredCustomerInvoices];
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
                    return sortConfig.direction === 'ascending'
                        ? aValue - bValue
                        : bValue - aValue;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredCustomerInvoices, sortConfig]);

    const requestSort = (key: string) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const totalPages = Math.ceil(sortedCustomerInvoices.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedCustomerInvoices.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const handleAddNewCustomerInvoiceClick = () => {
        navigate('/customerinvoice/create'); 
    };

    const handleDeleteClick = (sr: number) => {
        setInvoiceToDelete(sr);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (invoiceToDelete !== null) {
            setCustomerInvoices(customerInvoices.filter(invoiceItem => invoiceItem.sr !== invoiceToDelete));
            if (currentPage > Math.ceil((customerInvoices.length - 1) / itemsPerPage)) {
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setInvoiceToDelete(null);
            console.log(`Customer Invoice with SR: ${invoiceToDelete} deleted.`);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setInvoiceToDelete(null);
    };

    const handlePrintInvoice = (invoiceSr: number) => {
        console.log(`Printing invoice with SR: ${invoiceSr}`);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Cash/Credit Sale Order List</h1>
                    <p className="text-gray-500">Manage Cash/Credit Sale Order</p>
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewCustomerInvoiceClick}
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Customer Invoice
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
                        <button
                            className="p-2 border border-gray-300 rounded-l-md hover:bg-gray-100 h-full"
                            onClick={() => setShowFilterInputs(!showFilterInputs)}
                        >
                            <Filter className="w-5 h-5 text-gray-600" />
                        </button>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="border border-gray-300 rounded-r-md pl-3 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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

            {showFilterInputs && (
                <div className="flex flex-wrap gap-4 mb-4 mt-2">
                    <input
                        type="text"
                        placeholder="Filter by Customer Name"
                        className="border border-gray-300 rounded-md p-2 flex-grow"
                        value={customerFilter}
                        onChange={(e) => setCustomerFilter(e.target.value)}
                    />
                    {/* Custom Dropdown for Order Type Filter with Search */}
                    <div className="relative flex-grow">
                        <button
                            className="border border-gray-300 rounded-md p-2 w-full text-left flex justify-between items-center bg-white"
                            onClick={() => setShowOrderTypeDropdown(!showOrderTypeDropdown)}
                        >
                            {orderTypeFilter || "Filter by Order Type"}
                            {showOrderTypeDropdown ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        {showOrderTypeDropdown && (
                            <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg">
                                <div className="p-2">
                                    <input
                                        type="text"
                                        placeholder="Search order type..."
                                        className="w-full border border-gray-300 rounded-md p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={orderTypeSearchTerm}
                                        onChange={(e) => setOrderTypeSearchTerm(e.target.value)}
                                    />
                                </div>
                                <ul className="max-h-60 overflow-y-auto">
                                    <li
                                        className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                                        onClick={() => {
                                            setOrderTypeFilter('');
                                            setOrderTypeSearchTerm('');
                                            setShowOrderTypeDropdown(false);
                                        }}
                                    >
                                        All Order Types
                                    </li>
                                    {filteredOrderTypes.map((type) => (
                                        <li
                                            key={type}
                                            className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                                            onClick={() => {
                                                setOrderTypeFilter(type);
                                                setOrderTypeSearchTerm(''); // Clear search term after selection
                                                setShowOrderTypeDropdown(false);
                                            }}
                                        >
                                            {type}
                                        </li>
                                    ))}
                                    {filteredOrderTypes.length === 0 && (
                                        <li className="px-4 py-2 text-gray-500">No matching order types</li>
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Table Section */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Sr #', 'Order No', 'Order Date', 'Customer', 'Order Type', 'Net Amount', 'Status'].map((header) => (
                                <th
                                    key={header}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => requestSort(header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr'))}
                                >
                                    <div className="flex items-center">
                                        {header}
                                        {sortConfig.key === header.toLowerCase().replace(/ /g, '').replace(/#/g, 'sr') && (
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
                            currentItems.map((invoiceItem) => (
                                <tr key={invoiceItem.sr}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.orderNo}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.orderDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.customer}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.orderType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoiceItem.netAmount.toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${
                                                    invoiceItem.status === 'Paid'
                                                        ? 'bg-green-500' 
                                                        : invoiceItem.status === 'Pending'
                                                        ? 'bg-yellow-500'
                                                        : invoiceItem.status === 'Cancelled'
                                                        ? 'bg-red-500'
                                                        : 'bg-blue-500' // Finalized
                                                }
                                            `}
                                        >
                                            {invoiceItem.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        {/* Print Icon added here */}
                                        <button 
                                            className="text-gray-600 hover:text-gray-900 mr-3"
                                            onClick={() => handlePrintInvoice(invoiceItem.sr)}
                                        >
                                            <Printer className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(invoiceItem.sr)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                                    No customer invoices found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedCustomerInvoices.length)} of {sortedCustomerInvoices.length} entries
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

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Deletion</h2>
                        <p className="text-gray-700 mb-6">Are you sure you want to delete this invoice? This action cannot be undone.</p>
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

export default CustomerInvoiceList;