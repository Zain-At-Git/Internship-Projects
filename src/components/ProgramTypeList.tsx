import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProgramTypeItem {
    sr: number;
    code: string;
    name: string;
    description: string;
    status: 'Active' | 'In-Active'; 
}

const initialProgramTypes: ProgramTypeItem[] = [
    { sr: 1, code: 'PT-0000001', name: 'Undergraduate Degree', description: 'Programs for Bachelor degrees.', status: 'Active' },
    { sr: 2, code: 'PT-0000002', name: 'Graduate Diploma', description: 'Post-graduate diploma courses.', status: 'In-Active' },
    { sr: 3, code: 'PT-0000003', name: 'Doctoral Studies', description: 'Ph.D. and research-based programs.', status: 'Active' },
    { sr: 4, code: 'PT-0000004', name: 'Certification Course', description: 'Short-term professional certifications.', status: 'Active' },
    { sr: 5, code: 'PT-0000005', name: 'Vocational Training', description: 'Hands-on skill-based training programs.', status: 'In-Active' },
];

const ProgramTypeList = () => { 
    const navigate = useNavigate();

    const [programTypes, setProgramTypes] = useState(initialProgramTypes); // <--- Renamed state variable
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'ascending' });

    // New state for delete confirmation modal
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [programTypeToDelete, setProgramTypeToDelete] = useState<number | null>(null); // <--- Renamed state variable

    // --- Table Filtering and Sorting Logic ---
    const filteredProgramTypes = programTypes.filter(programType => // <--- Renamed variable
        Object.values(programType).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const sortedProgramTypes = useMemo(() => { // <--- Renamed variable
        let sortableItems = [...filteredProgramTypes];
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
    }, [filteredProgramTypes, sortConfig]);

    const requestSort = (key: string) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    // --- Pagination Logic ---
    const totalPages = Math.ceil(sortedProgramTypes.length / itemsPerPage); // <--- Renamed variable
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedProgramTypes.slice(indexOfFirstItem, indexOfLastItem); // <--- Renamed variable

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    // --- Navigation for Add New Button ---
    const handleAddNewProgramTypeClick = () => { // <--- Renamed function
        navigate('/programtype/create'); // <--- Updated navigation path
    };

    // --- Delete Modal Functions ---
    const handleDeleteClick = (sr: number) => {
        setProgramTypeToDelete(sr); // <--- Renamed state variable
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (programTypeToDelete !== null) { // <--- Renamed state variable
            setProgramTypes(programTypes.filter(programType => programType.sr !== programTypeToDelete)); // <--- Renamed state variable
            // Reset pagination if needed after deletion
            if (currentPage > Math.ceil((programTypes.length - 1) / itemsPerPage)) { // <--- Renamed state variable
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setProgramTypeToDelete(null); // <--- Renamed state variable
            // You might want to add a toast/notification here for successful deletion
            console.log(`Program Type with SR: ${programTypeToDelete} deleted.`); // <--- Updated console log
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setProgramTypeToDelete(null); // <--- Renamed state variable
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Program Type List</h1> {/* <--- Changed Heading */}
                    <p className="text-gray-500">Manage Your Program Type</p> {/* <--- Changed Subheading */}
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewProgramTypeClick} // <--- Updated onClick handler
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Program Type {/* <--- Changed Button Text */}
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
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search:"
                            className="border border-gray-300 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                    <thead className="bg-gray-50">
                        <tr>
                            {/* Table Headers remain the same as they are generic */}
                            {['Sr #', 'Code', 'Name', 'Description', 'Status'].map((header) => (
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
                            currentItems.map((programType) => ( // <--- Renamed variable
                                <tr key={programType.sr}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{programType.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{programType.code}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{programType.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{programType.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${
                                                    programType.status === 'Active'
                                                        ? 'bg-custom-green' // Assuming these are defined in tailwind.config.js
                                                        : 'bg-custom-red'
                                                }
                                            `}
                                        >
                                            {programType.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(programType.sr)} // <--- Updated onClick handler
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                    No Program Types found. {/* <--- Updated text */}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedProgramTypes.length)} of {sortedProgramTypes.length} entries {/* <--- Updated text */}
                </div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    {/* Pagination buttons */}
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

export default ProgramTypeList; 