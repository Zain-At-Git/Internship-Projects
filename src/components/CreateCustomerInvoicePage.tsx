import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Search, X, Truck, CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Props Interface for Input Component (unchanged) ---
interface InputProps {
    type?: string;
    placeholder?: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    readOnly?: boolean;
}

// Reusable Input component with explicit props (unchanged)
const Input: React.FC<InputProps> = ({ type = "text", placeholder = "", value, onChange, className = "", readOnly = false }) => (
    <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        className={`border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    />
);

// --- Props Interface for Select/SearchableSelect Options ---
interface SelectOption {
    value: string;
    label: string;
}

// --- NEW: SearchableSelect Component ---
interface SearchableSelectProps {
    options: SelectOption[];
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement> | string) => void; // Allow string for direct value selection
    placeholder?: string;
    className?: string;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ options, value, onChange, placeholder = "Select...", className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    const filteredOptions = useMemo(() => {
        return options.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [options, searchTerm]);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue); // Pass the raw value string
        setIsOpen(false);
        setSearchTerm(''); // Clear search term after selection
    };

    const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const displayValue = options.find(option => option.value === value)?.label || placeholder;

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <button
                type="button"
                className="border border-gray-300 rounded-md p-2 w-full text-left flex justify-between items-center bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={() => setIsOpen(!isOpen)}
            >
                {displayValue}
                {isOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
            </button>
            {isOpen && (
                <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg">
                    <div className="p-2">
                        <Input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full"
                        />
                    </div>
                    <ul className="max-h-60 overflow-y-auto">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <li
                                    key={option.value}
                                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSelect(option.value)}
                                >
                                    {option.label}
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-2 text-gray-500">No matching options</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};


// --- Interfaces for Data Structures ---

interface ProductItem {
    id: number;
    product: string;
    description: string;
    packing: string;
    color: string;
    scanBarCode: string;
    salePrice: number;
    carton: number;
    quantity: number;
    availableQuantity: number;
    subTotal: number;
    discPerFlat: number;
    discValue: number;
    sTax: number;
    netAmt: number;
}

interface ExpenseItem {
    id: number;
    expense: string;
    amount: number;
    paidBy: string;
    note: string;
    bank?: string;
    branch?: string;
    chequeNo?: string;
    chequeDate?: string;
    chequeCashDate?: string;
}

interface InvoiceSearchResult {
    id: number;
    product: string;
    qty: number;
    salePrice: number;
    subTotal: number;
    sTax: number;
    netAmt: number;
    selected: boolean;
}

interface VehicleInformation {
    customerName: string;
    mobileNo: string;
    vehicleNo: string;
    vehicleType: string;
    pendingOilDate: string;
    // Changed types to allow number | string for mileage fields
    oilMileage: string | number;
    currentMileage: string | number;
    dueMileage: string | number;
    averageMileage: string | number;
}

// Props Interface for CustomerInvoiceForm (unchanged)
interface CustomerInvoiceFormProps {
    onSave: (invoiceData: any) => void;
    onBack: () => void;
}


// --- Dummy Data Options ---

const customerOptions: SelectOption[] = [
    { value: 'Customer A', label: 'Customer A' },
    { value: 'Customer B', label: 'Customer B' },
    { value: 'Customer C', label: 'Customer C' },
];

const salesmanOptions: SelectOption[] = [
    { value: 'Salesman 1', label: 'Salesman 1' },
    { value: 'Salesman 2', label: 'Salesman 2' },
];

const productOptions: SelectOption[] = [
    { value: 'Product X', label: 'Product X' },
    { value: 'Product Y', label: 'Product Y' },
    { value: 'Product Z', label: 'Product Z' },
];

const packingOptions: SelectOption[] = [
    { value: 'Box', label: 'Box' },
    { value: 'Packet', label: 'Packet' },
];

const colorOptions: SelectOption[] = [
    { value: 'Red', label: 'Red' },
    { value: 'Blue', label: 'Blue' },
    { value: 'Green', label: 'Green' },
];

const paymentMethodOptions: SelectOption[] = [
    { value: 'CASH', label: 'CASH' },
    { value: 'CHEQUE', label: 'CHEQUE' },
    { value: 'BANK TRANSFER', label: 'BANK TRANSFER' },
];

const expenseOptions: SelectOption[] = [
    { value: 'Freight', label: 'Freight' },
    { value: 'Loading', label: 'Loading' },
    { value: 'Miscellaneous', label: 'Miscellaneous' },
];

const paidByOptions: SelectOption[] = [
    { value: 'Cashier', label: 'Cashier' },
    { value: 'Bank', label: 'Bank' },
];

// --- NEW: Country Options for Source of Supply ---
const countryOptions: SelectOption[] = [
    { value: 'UNITED ARAB EMIRATES', label: 'United Arab Emirates' },
    { value: 'UNITED STATES', label: 'United States' },
    { value: 'CANADA', label: 'Canada' },
    { value: 'UNITED KINGDOM', label: 'United Kingdom' },
    { value: 'GERMANY', label: 'Germany' },
    { value: 'FRANCE', label: 'France' },
    { value: 'JAPAN', label: 'Japan' },
    { value: 'CHINA', label: 'China' },
    { value: 'INDIA', label: 'India' },
    { value: 'AUSTRALIA', label: 'Australia' },
    { value: 'BRAZIL', label: 'Brazil' },
    { value: 'MEXICO', label: 'Mexico' },
    { value: 'SOUTH AFRICA', label: 'South Africa' },
    { value: 'SAUDI ARABIA', label: 'Saudi Arabia' },
    { value: 'EGYPT', label: 'Egypt' },
    { value: 'NIGERIA', label: 'Nigeria' },
    { value: 'ARGENTINA', label: 'Argentina' },
    { value: 'ITALY', label: 'Italy' },
    { value: 'SPAIN', label: 'Spain' },
    { value: 'RUSSIA', label: 'Russia' },
];

// --- NEW: Dummy Invoice Number Options for Search Invoice Modal ---
const invoiceNumberOptions: SelectOption[] = [
    { value: 'INV-001', label: 'INV-001' },
    { value: 'INV-002', label: 'INV-002' },
    { value: 'INV-003', label: 'INV-003' },
    { value: 'INV-004', label: 'INV-004' },
    { value: 'INV-005', label: 'INV-005' },
    { value: 'INV-006', label: 'INV-006' },
    { value: 'INV-007', label: 'INV-007' },
    { value: 'INV-008', label: 'INV-008' },
    { value: 'INV-009', label: 'INV-009' },
    { value: 'INV-010', label: 'INV-010' },
];


// Dummy Invoice Search Results
const dummyInvoiceSearchResults: InvoiceSearchResult[] = [
    { id: 1, product: 'Product A', qty: 10, salePrice: 50, subTotal: 500, sTax: 50, netAmt: 550, selected: false },
    { id: 2, product: 'Product B', qty: 5, salePrice: 100, subTotal: 500, sTax: 50, netAmt: 550, selected: false },
    { id: 3, product: 'Product C', qty: 20, salePrice: 20, subTotal: 400, sTax: 40, netAmt: 440, selected: false },
];


const CustomerInvoiceForm = ({ onSave, onBack }: CustomerInvoiceFormProps) => {
    const navigate = useNavigate();

    // --- Form States ---
    const [billNo, setBillNo] = useState('20250716123'); // Auto-generated
    const [transactionId, setTransactionId] = useState('K372'); // Auto-generated
    const [saleOrder, setSaleOrder] = useState('');
    const [customer, setCustomer] = useState('');
    const [priceList, setPriceList] = useState('');
    const [deliveryOrder, setDeliveryOrder] = useState('');
    const [customerFirst, setCustomerFirst] = useState('');
    const [salesman, setSalesman] = useState('');
    const [performaInvoice, setPerformaInvoice] = useState('');
    const [orderDate, setOrderDate] = useState('07/16/2025'); // Current date
    const [sourceOfSupply, setSourceOfSupply] = useState('UNITED ARAB EMIRATES'); // Initial value set to a country
    const [isTaxable, setIsTaxable] = useState(false);
    const [vat, setVat] = useState<number | string>(0); // Changed to allow string for empty input

    // Payment Type State
    const [paymentType, setPaymentType] = useState<'Cash' | 'Credit' | 'Cash Return' | 'Credit Return'>('Cash');
    const [cashPaymentMethod, setCashPaymentMethod] = useState(''); // For Cash type
    const [cashCustomerName, setCashCustomerName] = useState('');
    const [cashMobileNo, setCashMobileNo] = useState('');
    const [cashTRN, setCashTRN] = useState('');
    const [bankName, setBankName] = useState('');
    const [branchName, setBranchName] = useState('');
    const [chequeNo, setChequeNo] = useState('');
    const [chequeDate, setChequeDate] = useState('');
    const [chequeCashDate, setChequeCashDate] = useState('');

    // Product Section States
    const [currentProduct, setCurrentProduct] = useState('');
    const [currentDescription, setCurrentDescription] = useState('');
    const [currentPacking, setCurrentPacking] = useState('');
    const [currentColor, setCurrentColor] = useState('');
    const [currentScanBarCode, setCurrentScanBarCode] = useState('');
    const [currentSalePrice, setCurrentSalePrice] = useState<number | string>(0); // Changed to allow string for empty input
    const [currentCarton, setCurrentCarton] = useState<number | string>(0); // Changed to allow string for empty input
    const [currentQuantity, setCurrentQuantity] = useState<number | string>(0); // Changed to allow string for empty input
    const [currentAvailableQuantity, setCurrentAvailableQuantity] = useState<number | string>(0); // Changed to allow string for empty input
    const [addedProducts, setAddedProducts] = useState<ProductItem[]>([]);

    // Discount States
    const [discountPercentage, setDiscountPercentage] = useState<number | string>(0); // Changed to allow string for empty input
    const [discountValue, setDiscountValue] = useState<number | string>(0); // Changed to allow string for empty input
    const [furtherDiscountPercentage, setFurtherDiscountPercentage] = useState<number | string>(0); // Changed to allow string for empty input

    // Expense Section States
    const [currentExpense, setCurrentExpense] = useState('');
    const [currentExpenseAmount, setCurrentExpenseAmount] = useState<number | string>(0); // Changed to allow string for empty input
    const [currentPaidBy, setCurrentPaidBy] = useState('');
    const [currentNote, setCurrentNote] = useState('');
    const [currentExpenseBank, setCurrentExpenseBank] = useState('');
    const [currentExpenseBranch, setCurrentExpenseBranch] = useState('');
    const [currentExpenseChequeNo, setCurrentExpenseChequeNo] = useState('');
    const [currentExpenseChequeDate, setCurrentExpenseChequeDate] = useState('');
    const [currentExpenseChequeCashDate, setCurrentExpenseChequeCashDate] = useState('');
    const [addedExpenses, setAddedExpenses] = useState<ExpenseItem[]>([]);

    // Modals States
    const [showSearchInvoiceModal, setShowSearchInvoiceModal] = useState(false);
    const [searchInvoiceTerm, setSearchInvoiceTerm] = useState(''); // State for the selected invoice number
    const [invoiceSearchResults, setInvoiceSearchResults] = useState<InvoiceSearchResult[]>(dummyInvoiceSearchResults);

    const [showVehicleInfoModal, setShowVehicleInfoModal] = useState(false);
    const [vehicleInfo, setVehicleInfo] = useState<VehicleInformation>({
        customerName: '', mobileNo: '', vehicleNo: '', vehicleType: '',
        pendingOilDate: '',
        oilMileage: '',
        currentMileage: '',
        dueMileage: '',
        averageMileage: ''
    });

    // --- Calculations ---
    const subTotal = useMemo(() => {
        return addedProducts.reduce((sum, item) => sum + item.salePrice * item.quantity, 0);
    }, [addedProducts]);

    const totalDiscount = useMemo(() => {
        const percentageDisc = typeof discountPercentage === 'number' ? discountPercentage : 0;
        const valueDisc = typeof discountValue === 'number' ? discountValue : 0;
        const percentageDiscount = subTotal * (percentageDisc / 100);
        return percentageDiscount + valueDisc;
    }, [subTotal, discountPercentage, discountValue]);

    const furtherDiscountAmount = useMemo(() => {
        const furtherDiscPer = typeof furtherDiscountPercentage === 'number' ? furtherDiscountPercentage : 0;
        return (subTotal - totalDiscount) * (furtherDiscPer / 100);
    }, [subTotal, totalDiscount, furtherDiscountPercentage]);

    const totalVAT = useMemo(() => {
        const vatVal = typeof vat === 'number' ? vat : 0;
        if (isTaxable) {
            return (subTotal - totalDiscount - furtherDiscountAmount) * (vatVal / 100);
        }
        return 0;
    }, [subTotal, totalDiscount, furtherDiscountAmount, isTaxable, vat]);

    const netAmount = useMemo(() => {
        return subTotal - totalDiscount - furtherDiscountAmount + totalVAT;
    }, [subTotal, totalDiscount, furtherDiscountAmount, totalVAT]);

    const totalExpenseAmount = useMemo(() => {
        return addedExpenses.reduce((sum, item) => sum + item.amount, 0);
    }, [addedExpenses]);

    // Helper function to handle number input changes
    const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        return value === '' ? '' : Number(value);
    };

    // --- Handlers ---

    const handleAddProduct = () => {
        if (currentProduct && typeof currentQuantity === 'number' && currentQuantity > 0 && typeof currentSalePrice === 'number' && currentSalePrice > 0) {
            const newProduct: ProductItem = {
                id: addedProducts.length + 1,
                product: currentProduct,
                description: currentDescription,
                packing: currentPacking,
                color: currentColor,
                scanBarCode: currentScanBarCode,
                salePrice: currentSalePrice,
                carton: typeof currentCarton === 'number' ? currentCarton : 0,
                quantity: currentQuantity,
                availableQuantity: typeof currentAvailableQuantity === 'number' ? currentAvailableQuantity : 0,
                subTotal: currentSalePrice * currentQuantity,
                discPerFlat: 0,
                discValue: 0,
                sTax: 0,
                netAmt: currentSalePrice * currentQuantity,
            };
            setAddedProducts([...addedProducts, newProduct]);
            setCurrentProduct('');
            setCurrentDescription('');
            setCurrentPacking('');
            setCurrentColor('');
            setCurrentScanBarCode('');
            setCurrentSalePrice(0);
            setCurrentCarton(0);
            setCurrentQuantity(0);
            setCurrentAvailableQuantity(0);
        } else {
            console.log("Please fill in Product, Quantity, and Sale Price to add a product.");
        }
    };

    const handleDeleteProduct = (id: number) => {
        setAddedProducts(addedProducts.filter(product => product.id !== id));
    };

    const handleAddExpense = () => {
        if (currentExpense && typeof currentExpenseAmount === 'number' && currentExpenseAmount > 0 && currentPaidBy) {
            const newExpense: ExpenseItem = {
                id: addedExpenses.length + 1,
                expense: currentExpense,
                amount: currentExpenseAmount,
                paidBy: currentPaidBy,
                note: currentNote,
                bank: currentExpenseBank,
                branch: currentExpenseBranch,
                chequeNo: currentExpenseChequeNo,
                chequeDate: currentExpenseChequeDate,
                chequeCashDate: currentExpenseChequeCashDate,
            };
            setAddedExpenses([...addedExpenses, newExpense]);
            setCurrentExpense('');
            setCurrentExpenseAmount(0);
            setCurrentPaidBy('');
            setCurrentNote('');
            setCurrentExpenseBank('');
            setCurrentExpenseBranch('');
            setCurrentExpenseChequeNo('');
            setCurrentExpenseChequeDate('');
            setCurrentExpenseChequeCashDate('');
        } else {
            console.log("Please fill in Expense, Amount, and Paid By to add an expense.");
        }
    };

    const handleDeleteExpense = (id: number) => {
        setAddedExpenses(addedExpenses.filter(expense => expense.id !== id));
    };

    const handleSearchInvoice = () => {
        console.log(`Searching for invoice: ${searchInvoiceTerm}`);
        setShowSearchInvoiceModal(true);
    };

    const handleSelectInvoiceRow = (id: number) => {
        setInvoiceSearchResults(prev =>
            prev.map(item =>
                item.id === id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const handleGetSelectedInvoiceRows = () => {
        const selectedRows = invoiceSearchResults.filter(item => item.selected);
        console.log("Selected Invoice Rows:", selectedRows);
        setShowSearchInvoiceModal(false);
    };

    const handleAddVehicleInformation = () => {
        console.log("Adding vehicle information:", vehicleInfo);
        setShowVehicleInfoModal(false);
    };

    const handlePaymentTypeChange = (type: typeof paymentType) => {
        setPaymentType(type);
        setCashPaymentMethod('');
        setBankName('');
        setBranchName('');
        setChequeNo('');
        setChequeDate('');
        setChequeCashDate('');
    };

    const handleSave = () => {
        const invoiceData = {
            billNo,
            transactionId,
            saleOrder,
            customer,
            priceList,
            deliveryOrder,
            customerFirst,
            salesman,
            performaInvoice,
            orderDate,
            sourceOfSupply,
            isTaxable,
            vat: typeof vat === 'number' ? vat : 0, // Ensure number for saving
            paymentType,
            cashPaymentMethod,
            cashCustomerName,
            cashMobileNo,
            cashTRN,
            bankName,
            branchName,
            chequeNo,
            chequeDate,
            chequeCashDate,
            products: addedProducts,
            discountPercentage: typeof discountPercentage === 'number' ? discountPercentage : 0, // Ensure number for saving
            discountValue: typeof discountValue === 'number' ? discountValue : 0, // Ensure number for saving
            furtherDiscountPercentage: typeof furtherDiscountPercentage === 'number' ? furtherDiscountPercentage : 0, // Ensure number for saving
            expenses: addedExpenses,
            vehicleInfo: showVehicleInfoModal ? {
                ...vehicleInfo,
                oilMileage: typeof vehicleInfo.oilMileage === 'number' ? vehicleInfo.oilMileage : 0,
                currentMileage: typeof vehicleInfo.currentMileage === 'number' ? vehicleInfo.currentMileage : 0,
                dueMileage: typeof vehicleInfo.dueMileage === 'number' ? vehicleInfo.dueMileage : 0,
                averageMileage: typeof vehicleInfo.averageMileage === 'number' ? vehicleInfo.averageMileage : 0,
            } : null,
            subTotal,
            totalDiscount,
            furtherDiscountAmount,
            totalVAT,
            netAmount,
            totalExpenseAmount,
        };
        onSave(invoiceData);
    };

    return (
        <div className="w-full" style={{ maxWidth: '100%', height: '100%' }}>
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Add Customer Invoice</h1>

                {/* Top Row - Invoice Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Bill No.</label>
                        {/* Made Bill No. editable */}
                        <Input value={billNo} onChange={(e) => setBillNo(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Transaction Id</label>
                        {/* Made Transaction Id editable */}
                        <Input value={transactionId} onChange={(e) => setTransactionId(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Delivery Order</label>
                        <SearchableSelect options={[{ value: 'DO1', label: 'DO1' }, { value: 'DO2', label: 'DO2' }]} placeholder="Select Delivery Order" value={deliveryOrder} onChange={(val) => setDeliveryOrder(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Performa Invoice</label>
                        <SearchableSelect options={[{ value: 'PI1', label: 'PI1' }, { value: 'PI2', label: 'PI2' }]} placeholder="Select Performa Invoice" value={performaInvoice} onChange={(val) => setPerformaInvoice(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Sale Order</label>
                        <SearchableSelect options={[{ value: 'SO1', label: 'SO1' }, { value: 'SO2', label: 'SO2' }]} placeholder="Select Sale Order" value={saleOrder} onChange={(val) => setSaleOrder(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Customer</label>
                        <SearchableSelect options={customerOptions} placeholder="Select Customer" value={customer} onChange={(val) => setCustomer(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Price List</label>
                        <SearchableSelect options={[{ value: 'PL1', label: 'PL1' }, { value: 'PL2', label: 'PL2' }]} placeholder="Select Price List" value={priceList} onChange={(val) => setPriceList(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Salesman</label>
                        <SearchableSelect options={salesmanOptions} placeholder="Select Salesman" value={salesman} onChange={(val) => setSalesman(val as string)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Order Date</label>
                        <Input type="date" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Source of Supply</label>
                        {/* Changed from Input to SearchableSelect */}
                        <SearchableSelect options={countryOptions} placeholder="Select Country" value={sourceOfSupply} onChange={(val) => setSourceOfSupply(val as string)} />
                    </div>
                </div>

                {/* Payment Type Selection */}
                <div className="mb-6 border p-4 rounded-md bg-gray-50">
                    <div className="flex space-x-4 mb-4">
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                className="form-radio text-blue-600"
                                name="paymentType"
                                value="Cash"
                                checked={paymentType === 'Cash'}
                                onChange={() => handlePaymentTypeChange('Cash')}
                            />
                            <span className="ml-2 text-gray-700">Cash</span>
                        </label>
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                className="form-radio text-blue-600"
                                name="paymentType"
                                value="Credit"
                                checked={paymentType === 'Credit'}
                                onChange={() => handlePaymentTypeChange('Credit')}
                            />
                            <span className="ml-2 text-gray-700">Credit</span>
                        </label>
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                className="form-radio text-blue-600"
                                name="paymentType"
                                value="Cash Return"
                                checked={paymentType === 'Cash Return'}
                                onChange={() => handlePaymentTypeChange('Cash Return')}
                            />
                            <span className="ml-2 text-gray-700">Cash Return</span>
                        </label>
                        <label className="inline-flex items-center">
                            <input
                                type="radio"
                                className="form-radio text-blue-600"
                                name="paymentType"
                                value="Credit Return"
                                checked={paymentType === 'Credit Return'}
                                onChange={() => handlePaymentTypeChange('Credit Return')}
                            />
                            <span className="ml-2 text-gray-700">Credit Return</span>
                        </label>
                    </div>

                    {/* Common fields for Cash/Credit */}
                    {(paymentType === 'Cash' || paymentType === 'Credit') && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                                <Input placeholder="Customer Name" value={cashCustomerName} onChange={(e) => setCashCustomerName(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mobile No.</label>
                                <Input type="tel" placeholder="Mobile No." value={cashMobileNo} onChange={(e) => setCashMobileNo(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">TRN</label>
                                <Input placeholder="TRN" value={cashTRN} onChange={(e) => setCashTRN(e.target.value)} />
                            </div>
                        </div>
                    )}

                    {/* Cash Specific Fields */}
                    {paymentType === 'Cash' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Payment Type</label>
                                <SearchableSelect options={paymentMethodOptions} placeholder="Select Payment Type" value={cashPaymentMethod} onChange={(val) => setCashPaymentMethod(val as string)} />
                            </div>
                            {(cashPaymentMethod === 'CHEQUE' || cashPaymentMethod === 'BANK TRANSFER') && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Bank</label>
                                        <Input placeholder="Bank Name" value={bankName} onChange={(e) => setBankName(e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Branch</label>
                                        <Input placeholder="Branch Name" value={branchName} onChange={(e) => setBranchName(e.target.value)} />
                                    </div>
                                </>
                            )}
                            {cashPaymentMethod === 'CHEQUE' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Cheque NO</label>
                                        <Input placeholder="Cheque No" value={chequeNo} onChange={(e) => setChequeNo(e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Cheque Date</label>
                                        <Input type="date" placeholder="Cheque Date" value={chequeDate} onChange={(e) => setChequeDate(e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Cheque Cash Date</label>
                                        <Input type="date" placeholder="Cheque Cash Date" value={chequeCashDate} onChange={(e) => setChequeCashDate(e.target.value)} />
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* Return Specific Fields */}
                    {(paymentType === 'Cash Return' || paymentType === 'Credit Return') && (
                        <div className="flex justify-start mb-4">
                            <button
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                                onClick={() => setShowSearchInvoiceModal(true)}
                            >
                                <Search className="w-5 h-5 mr-2" />
                                Search Invoice
                            </button>
                        </div>
                    )}

                    <div className="flex items-center mt-4">
                        <label className="inline-flex items-center mr-4">
                            <input
                                type="checkbox"
                                className="form-checkbox text-blue-600"
                                checked={isTaxable}
                                onChange={(e) => setIsTaxable(e.target.checked)}
                            />
                            <span className="ml-2 text-gray-700">Is Taxable</span>
                        </label>
                        {isTaxable && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">VAT (%)</label>
                                <Input type="number" placeholder="0" value={vat} onChange={(e) => setVat(handleNumberInputChange(e))} className="w-24" />
                            </div>
                        )}
                        <button
                            className="ml-auto bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                            onClick={() => setShowVehicleInfoModal(true)}
                        >
                            <Truck className="w-5 h-5 mr-2" />
                            Add Vehicle Information
                        </button>
                    </div>
                </div>

                {/* Product Section */}
                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Product</label>
                            <SearchableSelect options={productOptions} placeholder="Select Product" value={currentProduct} onChange={(val) => setCurrentProduct(val as string)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <Input placeholder="Description" value={currentDescription} onChange={(e) => setCurrentDescription(e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Packing</label>
                            <SearchableSelect options={packingOptions} placeholder="Select Packing" value={currentPacking} onChange={(val) => setCurrentPacking(val as string)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Color</label>
                            <SearchableSelect options={colorOptions} placeholder="Select Color" value={currentColor} onChange={(val) => setCurrentColor(val as string)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Scan Bar Code</label>
                            <Input placeholder="Scan Bar Code" value={currentScanBarCode} onChange={(e) => setCurrentScanBarCode(e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Sale Price</label>
                            <Input type="number" placeholder="Sale Price" value={currentSalePrice} onChange={(e) => setCurrentSalePrice(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Carton</label>
                            <Input type="number" placeholder="Carton" value={currentCarton} onChange={(e) => setCurrentCarton(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quantity</label>
                            <Input type="number" placeholder="Quantity" value={currentQuantity} onChange={(e) => setCurrentQuantity(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Available Quantity</label>
                            <Input type="number" placeholder="Available Quantity" value={currentAvailableQuantity} readOnly onChange={function (e: React.ChangeEvent<HTMLInputElement>): void {
                                throw new Error('Function not implemented.');
                            } } />
                        </div>
                        <div className="flex items-end">
                            <button
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm w-full justify-center"
                                onClick={handleAddProduct}
                            >
                                Add
                            </button>
                        </div>
                    </div>

                    {/* Added Products Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sr #</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Packing</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Color</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Carton</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sale Price</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sub Total</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Disc. Per Flat</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Disc. Value</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">S.Tax</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Net Amt.</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {addedProducts.length > 0 ? (
                                    addedProducts.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.id}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.product}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.description || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.packing || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.color || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.carton}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.quantity}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.salePrice.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.subTotal.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.discPerFlat.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.discValue.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.sTax.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.netAmt.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    className="text-red-600 hover:text-red-900"
                                                    onClick={() => handleDeleteProduct(item.id)}
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={14} className="px-4 py-2 text-center text-sm text-gray-500">
                                            No products added.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Discount and Totals Section */}
                <div className="mb-6 p-4 border rounded-lg bg-gray-50 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Discount Percentage (%)</label>
                            <Input type="number" placeholder="0" value={discountPercentage} onChange={(e) => setDiscountPercentage(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Discount Value</label>
                            <Input type="number" placeholder="0" value={discountValue} onChange={(e) => setDiscountValue(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Further Discount Percentage (%)</label>
                            <Input type="number" placeholder="0" value={furtherDiscountPercentage} onChange={(e) => setFurtherDiscountPercentage(handleNumberInputChange(e))} />
                        </div>
                    </div>
                    <div className="w-full md:w-auto md:min-w-[200px] text-right space-y-2">
                        <div className="flex justify-between font-semibold text-gray-800">
                            <span>Sub Total</span>
                            <span>{subTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                            <span>Discount</span>
                            <span>{totalDiscount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                            <span>Further Discount</span>
                            <span>{furtherDiscountAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                            <span>VAT ({typeof vat === 'number' ? vat : 0}%)</span>
                            <span>{totalVAT.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg text-blue-700 border-t pt-2 mt-2">
                            <span>Net Amount</span>
                            <span>{netAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Expense Section */}
                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Expenses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Expense</label>
                            <SearchableSelect options={expenseOptions} placeholder="Select Expense" value={currentExpense} onChange={(val) => setCurrentExpense(val as string)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Amount</label>
                            <Input type="number" placeholder="Amount" value={currentExpenseAmount} onChange={(e) => setCurrentExpenseAmount(handleNumberInputChange(e))} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Paid By</label>
                            <SearchableSelect options={paidByOptions} placeholder="Select Paid By" value={currentPaidBy} onChange={(val) => setCurrentPaidBy(val as string)} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Note</label>
                            <Input placeholder="Note" value={currentNote} onChange={(e) => setCurrentNote(e.target.value)} />
                        </div>
                        {(currentPaidBy === 'CHEQUE' || currentPaidBy === 'BANK TRANSFER') && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Bank</label>
                                    <Input placeholder="Bank" value={currentExpenseBank} onChange={(e) => setCurrentExpenseBank(e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Branch</label>
                                    <Input placeholder="Branch" value={currentExpenseBranch} onChange={(e) => setCurrentExpenseBranch(e.target.value)} />
                                </div>
                            </>
                        )}
                        {currentPaidBy === 'CHEQUE' && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Cheque NO</label>
                                    <Input placeholder="Cheque No" value={currentExpenseChequeNo} onChange={(e) => setCurrentExpenseChequeNo(e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Cheque Date</label>
                                    <Input type="date" placeholder="Cheque Date" value={currentExpenseChequeDate} onChange={(e) => setCurrentExpenseChequeDate(e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Cheque Cash Date</label>
                                    <Input type="date" placeholder="Cheque Cash Date" value={currentExpenseChequeCashDate} onChange={(e) => setCurrentExpenseChequeCashDate(e.target.value)} />
                                </div>
                            </>
                        )}
                        <div className="flex items-end">
                            <button
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm w-full justify-center"
                                onClick={handleAddExpense}
                            >
                                Add
                            </button>
                        </div>
                    </div>

                    {/* Added Expenses Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sr #</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Expense</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Paid By</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Bank</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Branch</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cheque NO</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cheque Date</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Cheque Cash Date</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {addedExpenses.length > 0 ? (
                                    addedExpenses.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.id}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.expense}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.paidBy}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.note || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.bank || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.branch || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.chequeNo || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.chequeDate || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.chequeCashDate || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.amount.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    className="text-red-600 hover:text-red-900"
                                                    onClick={() => handleDeleteExpense(item.id)}
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={11} className="px-4 py-2 text-center text-sm text-gray-500">
                                            No expenses added.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="text-right font-bold text-lg text-gray-800 mt-4">
                        Total Expense: {totalExpenseAmount.toFixed(2)}
                    </div>
                </div>

                {/* Bottom Buttons */}
                <div className="flex justify-end space-x-4 mt-6">
                    <button
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-6 rounded-md shadow-sm"
                        onClick={onBack}
                    >
                        Back
                    </button>
                    <button
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md shadow-sm"
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </div>
            </div>

            {/* Search Invoice Modal */}
            {showSearchInvoiceModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-3xl w-full relative">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Search Invoice</h2>
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            onClick={() => setShowSearchInvoiceModal(false)}
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex mb-4 space-x-3">
                            {/* Replaced Input with SearchableSelect for invoice search */}
                            <SearchableSelect
                                options={invoiceNumberOptions}
                                placeholder="Select Invoice No."
                                value={searchInvoiceTerm}
                                onChange={(val) => setSearchInvoiceTerm(val as string)}
                                className="flex-grow"
                            />
                            <button
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                                onClick={() => { /* Implement actual search logic here */ console.log("Searching invoice..."); }}
                            >
                                Search
                            </button>
                        </div>

                        <div className="overflow-x-auto mb-4">
                            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sale Price</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sub Total</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">S.Tax</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Net Amt.</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Select</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {invoiceSearchResults.length > 0 ? (
                                        invoiceSearchResults.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.product}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.qty}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.salePrice.toFixed(2)}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.subTotal.toFixed(2)}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.sTax.toFixed(2)}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.netAmt.toFixed(2)}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm text-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={item.selected}
                                                        onChange={() => handleSelectInvoiceRow(item.id)}
                                                        className="form-checkbox text-blue-600"
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="px-4 py-2 text-center text-sm text-gray-500">
                                                No invoices found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                                onClick={handleGetSelectedInvoiceRows}
                            >
                                Get Selected Rows
                            </button>
                            <button
                                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                                onClick={() => setShowSearchInvoiceModal(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Vehicle Information Modal */}
            {showVehicleInfoModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full relative">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Vehicle Information</h2>
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                            onClick={() => setShowVehicleInfoModal(false)}
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                                <Input placeholder="Customer Name" value={vehicleInfo.customerName} onChange={(e) => setVehicleInfo({ ...vehicleInfo, customerName: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mobile No.</label>
                                <Input type="tel" placeholder="Mobile No." value={vehicleInfo.mobileNo} onChange={(e) => setVehicleInfo({ ...vehicleInfo, mobileNo: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Vehicle No</label>
                                <Input placeholder="Vehicle No" value={vehicleInfo.vehicleNo} onChange={(e) => setVehicleInfo({ ...vehicleInfo, vehicleNo: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Vehicle Type</label>
                                <Input placeholder="Vehicle Type" value={vehicleInfo.vehicleType} onChange={(e) => setVehicleInfo({ ...vehicleInfo, vehicleType: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Pending Oil Date</label>
                                <Input type="date" placeholder="mm/dd/yyyy" value={vehicleInfo.pendingOilDate} onChange={(e) => setVehicleInfo({ ...vehicleInfo, pendingOilDate: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Oil Mileage</label>
                                <Input type="number" placeholder="Oil Mileage" value={vehicleInfo.oilMileage} onChange={(e) => setVehicleInfo(prev => ({ ...prev, oilMileage: handleNumberInputChange(e) }))} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Current Mileage</label>
                                <Input type="number" placeholder="Current Mileage" value={vehicleInfo.currentMileage} onChange={(e) => setVehicleInfo(prev => ({ ...prev, currentMileage: handleNumberInputChange(e) }))} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Due Mileage</label>
                                <Input type="number" placeholder="Due Mileage" value={vehicleInfo.dueMileage} onChange={(e) => setVehicleInfo(prev => ({ ...prev, dueMileage: handleNumberInputChange(e) }))} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Average Mileage</label>
                                <Input type="number" placeholder="Average Mileage" value={vehicleInfo.averageMileage} onChange={(e) => setVehicleInfo(prev => ({ ...prev, averageMileage: handleNumberInputChange(e) }))} />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md shadow-sm"
                                onClick={handleAddVehicleInformation}
                            >
                                Add Vehicle Information
                            </button>
                            <button
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-md shadow-sm"
                                onClick={() => setShowVehicleInfoModal(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerInvoiceForm;
