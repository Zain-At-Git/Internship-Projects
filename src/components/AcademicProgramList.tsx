import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Dummy data for Academic Programs - UPDATED WITH NEW COLUMNS
const initialAcademicPrograms = [
    { sr: 1, code: 'AP-0000001', name: 'Bachelors in Computer Science', description: '4-year undergraduate program focusing on CS.', status: 'Active', programType: 'Undergraduate', programFee: 120000 },
    { sr: 2, code: 'AP-0000002', name: 'Masters in Data Science', description: '2-year postgraduate program for data analytics.', status: 'Active', programType: 'Postgraduate', programFee: 85000 },
    { sr: 3, code: 'AP-0000003', name: 'Associate Degree in Arts', description: '2-year associate program.', status: 'In-Active', programType: 'Associate', programFee: 45000 },
    { sr: 4, code: 'AP-0000004', name: 'Ph.D. in Physics', description: 'Doctoral research program in theoretical physics.', status: 'Active', programType: 'Doctorate', programFee: 150000 },
    { sr: 5, code: 'AP-0000005', name: 'Diploma in Graphic Design', description: '1-year vocational diploma.', status: 'In-Active', programType: 'Diploma', programFee: 30000 },
    { sr: 6, code: 'AP-0000006', name: 'Bachelors in Electrical Engineering', description: 'Undergraduate engineering program.', status: 'Active', programType: 'Undergraduate', programFee: 130000 },
    { sr: 7, code: 'AP-0000007', name: 'Masters in Business Administration', description: 'Postgraduate business program.', status: 'Active', programType: 'Postgraduate', programFee: 90000 },
];

const AcademicProgramList = () => {
    const navigate = useNavigate();

    const [academicPrograms, setAcademicPrograms] = useState(initialAcademicPrograms);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'ascending' });

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [programToDelete, setProgramToDelete] = useState<number | null>(null);

    // --- Table Filtering and Sorting Logic ---
    const filteredAcademicPrograms = academicPrograms.filter(program =>
        Object.values(program).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const sortedAcademicPrograms = useMemo(() => {
        let sortableItems = [...filteredAcademicPrograms];
        if (sortConfig.key) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key as keyof typeof a];
                const bValue = b[sortConfig.key as keyof typeof b];

                // Handle string comparison for text fields
                if (typeof aValue === 'string' && typeof bValue === 'string') {
                    return sortConfig.direction === 'ascending'
                        ? aValue.localeCompare(bValue)
                        : bValue.localeCompare(aValue);
                }
                // Handle number comparison for numeric fields like programFee, sr
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    return sortConfig.direction === 'ascending'
                        ? aValue - bValue
                        : bValue - aValue;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [filteredAcademicPrograms, sortConfig]);

    const requestSort = (key: string) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    // --- Pagination Logic ---
    const totalPages = Math.ceil(sortedAcademicPrograms.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedAcademicPrograms.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    // --- Navigation for Add New Button ---
    const handleAddNewProgramClick = () => {
        navigate('/academicprogram/create');
    };

    // --- Delete Modal Functions ---
    const handleDeleteClick = (sr: number) => {
        setProgramToDelete(sr);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (programToDelete !== null) {
            setAcademicPrograms(academicPrograms.filter(program => program.sr !== programToDelete));
            if (currentPage > Math.ceil((academicPrograms.length - 1) / itemsPerPage)) {
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setProgramToDelete(null);
            console.log(`Academic Program with SR: ${programToDelete} deleted.`);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setProgramToDelete(null);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Academic Program List</h1>
                    <p className="text-gray-500">Manage Your Academic Programs</p>
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewProgramClick}
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Academic Program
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
                            {/* UPDATED HEADERS */}
                            {['Sr #', 'Code', 'Name', 'Description', 'Program Type', 'Program Fee', 'Status'].map((header) => (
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
                            currentItems.map((program) => (
                                <tr key={program.sr}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{program.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{program.code}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{program.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{program.description}</td>
                                    {/* NEW COLUMNS */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{program.programType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Rs. {program.programFee.toLocaleString()}</td> {/* Format as currency */}
                                    {/* END NEW COLUMNS */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${
                                                    program.status === 'Active'
                                                        ? 'bg-custom-green'
                                                        : 'bg-custom-red'
                                                }
                                            `}
                                        >
                                            {program.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(program.sr)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500"> {/* <--- Updated colspan */}
                                    No academic programs found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedAcademicPrograms.length)} of {sortedAcademicPrograms.length} entries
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

export default AcademicProgramList;