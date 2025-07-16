import React, { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronUp, FileText, FileSpreadsheet, Printer, Search, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Define the interface for an AcademicSection item
interface AcademicSectionItem {
    sr: number;
    code: string;
    name: string;
    description: string;
    status: 'Active' | 'In-Active';
}

// Dummy data for the table
const initialAcademicSections: AcademicSectionItem[] = [
    { sr: 1, code: 'SEC-001', name: 'Primary Section A', description: 'Section for grades 1-3.', status: 'Active' },
    { sr: 2, code: 'SEC-002', name: 'Primary Section B', description: 'Section for grades 1-3 (alternative).', status: 'In-Active' },
    { sr: 3, code: 'SEC-003', name: 'Junior Section', description: 'Section for grades 4-6.', status: 'Active' },
    { sr: 4, code: 'SEC-004', name: 'Senior Section', description: 'Section for grades 7-9.', status: 'Active' },
    { sr: 5, code: 'SEC-005', name: 'Matric Section', description: 'Section for grade 10.', status: 'In-Active' },
    { sr: 6, code: 'SEC-006', name: 'Intermediate Section', description: 'Section for grades 11-12.', status: 'Active' },
];

const AcademicSectionList = () => {
    const navigate = useNavigate();

    const [academicSections, setAcademicSections] = useState(initialAcademicSections);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'ascending' });

    // State for delete confirmation modal
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [sectionToDelete, setSectionToDelete] = useState<number | null>(null);

    const filteredAcademicSections = academicSections.filter(sectionItem =>
        Object.values(sectionItem).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const sortedAcademicSections = useMemo(() => {
        let sortableItems = [...filteredAcademicSections];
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
    }, [filteredAcademicSections, sortConfig]);

    const requestSort = (key: string) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const totalPages = Math.ceil(sortedAcademicSections.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = sortedAcademicSections.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const handleAddNewAcademicSectionClick = () => {
        // Change this line:
        navigate('/section/create'); // <--- CORRECTED PATH
    };

    const handleDeleteClick = (sr: number) => {
        setSectionToDelete(sr);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        if (sectionToDelete !== null) {
            setAcademicSections(academicSections.filter(sectionItem => sectionItem.sr !== sectionToDelete));
            if (currentPage > Math.ceil((academicSections.length - 1) / itemsPerPage)) {
                setCurrentPage(Math.max(1, currentPage - 1));
            }
            setShowDeleteModal(false);
            setSectionToDelete(null);
            console.log(`Academic Section with SR: ${sectionToDelete} deleted.`);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setSectionToDelete(null);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Academic Section List</h1>
                    <p className="text-gray-500">Manage your Academic Section</p>
                </div>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                    onClick={handleAddNewAcademicSectionClick}
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Academic Section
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
                            currentItems.map((sectionItem) => (
                                <tr key={sectionItem.sr}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sectionItem.sr}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sectionItem.code}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sectionItem.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sectionItem.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            className={`
                                                font-medium inline-block py-1 px-2 rounded-md text-white text-center min-w-[80px]
                                                ${
                                                    sectionItem.status === 'Active'
                                                        ? 'bg-custom-green'
                                                        : 'bg-custom-red'
                                                }
                                            `}
                                        >
                                            {sectionItem.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900"
                                            onClick={() => handleDeleteClick(sectionItem.sr)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                                    No academic sections found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-600">
                    Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedAcademicSections.length)} of {sortedAcademicSections.length} entries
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

export default AcademicSectionList;