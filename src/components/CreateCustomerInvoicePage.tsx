/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Search, X, Truck, CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface InputProps {
    type?: string;
    placeholder?: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    readOnly?: boolean;
}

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

interface SelectOption {
    value: string;
    label: string;
}

interface SearchableSelectProps {
    options: SelectOption[];
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement> | string) => void;
    placeholder?: string;
    className?: string;
    onSearchTermChange?: (term: string) => void;
    isSearching?: boolean;
    onLoadMore?: () => void;
    hasMore?: boolean;
    isLoadingMore?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ options, value, onChange, placeholder = "Select...", className = "", onSearchTermChange, isSearching = false, onLoadMore, hasMore, isLoadingMore }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const filteredOptions = useMemo(() => {
        if (onSearchTermChange) {
            return options;
        }
        return options.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [options, searchTerm, onSearchTermChange]);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
        setSearchTerm('');
    };

    const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
        const target = e.currentTarget;
        if (target.scrollHeight - target.scrollTop <= target.clientHeight + 1) {
            if (hasMore && !isLoadingMore && onLoadMore) {
                onLoadMore();
            }
        }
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

    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);


    const displayValue = options.find(option => option.value === value)?.label || placeholder;

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <button
                type="button"
                className="border border-gray-300 rounded-md p-2 w-full text-left flex justify-between items-center bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={() => {
                    setIsOpen(!isOpen);
                    if (!isOpen) {
                        setSearchTerm('');
                    }
                }}
            >
                {displayValue}
                {isOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
            </button>
            {isOpen && (
                <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="block w-full px-3 py-2 border-b border-gray-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            if (onSearchTermChange) {
                                onSearchTermChange(e.target.value);
                            }
                        }}
                        onClick={(e) => e.stopPropagation()}
                        ref={searchInputRef}
                    />
                    <ul className="max-h-60 overflow-y-auto" onScroll={handleScroll}>
                        {isSearching && !isLoadingMore ? (
                            <li className="px-4 py-2 text-gray-500">Searching...</li>
                        ) : filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <li
                                    key={option.label} // Use label for key as it's more likely to be unique (SKU + Name)
                                    className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                                    onClick={() => handleSelect(option.value)}
                                >
                                    {option.label}
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-2 text-gray-500">No matching options</li>
                        )}
                        {isLoadingMore && <li className="px-4 py-2 text-center text-gray-500">Loading...</li>}
                    </ul>
                </div>
            )}
        </div>
    );
};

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
    discountType: 'Flat' | 'Percentage';
    discountValue: number;
    sTax: number;
    netAmt: number;
}

interface ExpenseItem {
    id: number;
    expense: string;
    amount: number;
    paidBy: string;
    note: string;
    expensePaymentMethod?: string;
    bankName?: string;
    branchName?: string;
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
    oilMileage: string | number;
    currentMileage: string | number;
    dueMileage: string | number;
    averageMileage: string | number;
}

interface CustomerInvoiceFormProps {
    onSave: (invoiceData: unknown) => void;
    onBack: () => void;
}

const customerOptions: SelectOption[] = [
    { value: 'Customer A', label: 'Customer A' },
    { value: 'Customer B', label: 'Customer B' },
    { value: 'Customer C', label: 'Customer C' },
];

const salesmanOptions: SelectOption[] = [
    { value: 'Salesman 1', label: 'Salesman 1' },
    { value: 'Salesman 2', label: 'Salesman 2' },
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
    { value: 'Customer', label: 'Customer' },
    { value: 'By Own', label: 'By Own' },
];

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

const bankOptions: SelectOption[] = [
    { value: 'Bank A', label: 'Bank A' },
    { value: 'Bank B', label: 'Bank B' },
    { value: 'Bank C', label: 'Bank C' },
    { value: 'National Bank', label: 'National Bank' },
    { value: 'International Bank', label: 'International Bank' },
];

const branchOptions: SelectOption[] = [
    { value: 'Main Branch', label: 'Main Branch' },
    { value: 'Downtown Branch', label: 'Downtown Branch' },
    { value: 'North Branch', label: 'North Branch' },
    { value: 'South Branch', label: 'South Branch' },
];


const dummyInvoiceSearchResults: InvoiceSearchResult[] = [
    { id: 1, product: 'Product A', qty: 10, salePrice: 50, subTotal: 500, sTax: 50, netAmt: 550, selected: false },
    { id: 2, product: 'Product B', qty: 5, salePrice: 100, subTotal: 500, sTax: 50, netAmt: 550, selected: false },
    { id: 3, product: 'Product C', qty: 20, salePrice: 20, subTotal: 400, sTax: 40, netAmt: 440, selected: false },
];

const vatOptions: SelectOption[] = [
    { value: '0', label: '0%' },
    { value: '5', label: '5%' },
    { value: '7', label: '7%' },
    { value: '10', label: '10%' },
    { value: '15', label: '15%' },
    { value: '20', label: '20%' },
];

const productDiscountTypeOptions: SelectOption[] = [
    { value: 'Flat', label: 'Flat' },
    { value: 'Percentage', label: 'Percentage' },
];


const CustomerInvoiceForm = ({ onSave, onBack }: CustomerInvoiceFormProps) => {
    const navigate = useNavigate();

    const [billNo, setBillNo] = useState('20250716123');
    const [transactionId, setTransactionId] = useState('#372');
    const [saleOrder, setSaleOrder] = useState('');
    const [customer, setCustomer] = useState('');
    const [priceList, setPriceList] = useState('');
    const [deliveryOrder, setDeliveryOrder] = useState('');
    const [customerFirst, setCustomerFirst] = useState('');
    const [salesman, setSalesman] = useState('');
    const [performaInvoice, setPerformaInvoice] = useState('');
    const [orderDate, setOrderDate] = useState('07/16/2025');
    const [productSearchTerm, setProductSearchTerm] = useState('');
    const [productOptions, setProductOptions] = useState<SelectOption[]>([]);
    const [isSearchingProducts, setIsSearchingProducts] = useState(false);
    const [isLoadingMoreProducts, setIsLoadingMoreProducts] = useState(false);
    const [productPage, setProductPage] = useState(1);
    const [hasMoreProducts, setHasMoreProducts] = useState(true);



    const [sourceOfSupply, setSourceOfSupply] = useState('UNITED ARAB EMIRATES');
    const [isTaxable, setIsTaxable] = useState(false);
    const [vat, setVat] = useState<number | string>(0);

    const [paymentType, setPaymentType] = useState<'Cash' | 'Credit' | 'Cash Return' | 'Credit Return'>('Cash');
    const [cashPaymentMethod, setCashPaymentMethod] = useState('');
    const [cashCustomerName, setCashCustomerName] = useState('');
    const [cashMobileNo, setCashMobileNo] = useState('');
    const [cashTRN, setCashTRN] = useState('');
    const [bankName, setBankName] = useState('');
    const [branchName, setBranchName] = useState('');
    const [chequeNo, setChequeNo] = useState('');
    const [chequeDate, setChequeDate] = useState('');
    const [chequeCashDate, setChequeCashDate] = useState('');

    const [currentProduct, setCurrentProduct] = useState('');
    const [currentProductDescription, setCurrentProductDescription] = useState('');
    const [currentPacking, setCurrentPacking] = useState('');
    const [currentColor, setCurrentColor] = useState('');
    const [currentScanBarCode, setCurrentScanBarCode] = useState('');
    const [currentSalePrice, setCurrentSalePrice] = useState<number | string>(0);
    const [currentCarton, setCurrentCarton] = useState<number | string>(0);
    const [currentQuantity, setCurrentQuantity] = useState<number | string>(0);
    const [currentAvailableQuantity, setCurrentAvailableQuantity] = useState<number | string>(0);
    const [currentDiscountType, setCurrentDiscountType] = useState<'Flat' | 'Percentage'>('Flat');
    const [currentDiscountValue, setCurrentDiscountValue] = useState<number | string>(0);
    const [addedProducts, setAddedProducts] = useState<ProductItem[]>([]);

    const [furtherDiscountType, setFurtherDiscountType] = useState<'Flat' | 'Percentage'>('Percentage');
    const [furtherDiscountValue, setFurtherDiscountValue] = useState<number | string>(0);

    const [currentExpense, setCurrentExpense] = useState('');
    const [currentExpenseAmount, setCurrentExpenseAmount] = useState<number | string>(0);
    const [currentPaidBy, setCurrentPaidBy] = useState('');
    const [currentNote, setCurrentNote] = useState('');
    const [expensePaymentMethod, setExpensePaymentMethod] = useState('');
    const [currentExpenseBank, setCurrentExpenseBank] = useState('');
    const [currentExpenseBranch, setCurrentExpenseBranch] = useState('');
    const [currentExpenseChequeNo, setCurrentExpenseChequeNo] = useState('');
    const [currentExpenseChequeDate, setCurrentExpenseChequeDate] = useState('');
    const [currentExpenseChequeCashDate, setCurrentExpenseChequeCashDate] = useState('');
    const [addedExpenses, setAddedExpenses] = useState<ExpenseItem[]>([]);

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

    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [showToast, setShowToast] = useState(false);
    const [toastVariant, setToastVariant] = useState<'default' | 'destructive'>('default');

    const subTotal = useMemo(() => {
        return addedProducts.reduce((sum, item) => sum + (item.salePrice * item.quantity), 0);
    }, [addedProducts]);

    const totalProductDiscount = useMemo(() => {
        return addedProducts.reduce((sum, item) => {
            const itemSubTotal = item.salePrice * item.quantity;
            let calculatedDiscountAmount = 0;
            const discVal = typeof item.discountValue === 'number' ? item.discountValue : 0;

            if (item.discountType === 'Percentage') {
                calculatedDiscountAmount = itemSubTotal * (discVal / 100);
            } else { // 'Flat'
                calculatedDiscountAmount = discVal;
            }
            return sum + calculatedDiscountAmount;
        }, 0);
    }, [addedProducts]);

    const netAmountBeforeFurtherDiscount = useMemo(() => {
        return subTotal - totalProductDiscount;
    }, [subTotal, totalProductDiscount]);

    const furtherDiscountAmount = useMemo(() => {
        let calculatedFurtherDiscount = 0;
        const discVal = typeof furtherDiscountValue === 'number' ? furtherDiscountValue : 0;

        if (furtherDiscountType === 'Percentage') {
            calculatedFurtherDiscount = netAmountBeforeFurtherDiscount * (discVal / 100);
        } else { // 'Flat'
            calculatedFurtherDiscount = discVal;
        }
        return calculatedFurtherDiscount;
    }, [netAmountBeforeFurtherDiscount, furtherDiscountType, furtherDiscountValue]);

    const totalVAT = useMemo(() => {
        const vatVal = typeof vat === 'number' ? vat : 0;
        if (isTaxable) {
            return (netAmountBeforeFurtherDiscount - furtherDiscountAmount) * (vatVal / 100);
        }
        return 0;
    }, [netAmountBeforeFurtherDiscount, furtherDiscountAmount, isTaxable, vat]);

    const netAmount = useMemo(() => {
        return netAmountBeforeFurtherDiscount - furtherDiscountAmount + totalVAT;
    }, [netAmountBeforeFurtherDiscount, furtherDiscountAmount, totalVAT]);

    const totalExpenseAmount = useMemo(() => {
        return addedExpenses.reduce((sum, item) => sum + item.amount, 0);
    }, [addedExpenses]);

    const handleNumberInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        return value === '' ? '' : Number(value);
    };

    // --- Toast Function ---
    const showToastMessage = (message: string, variant: 'default' | 'destructive' = 'default') => {
        setToastMessage(message);
        setToastVariant(variant);
        setShowToast(true);
        const timer = setTimeout(() => {
            setShowToast(false);
            setToastMessage(null);
        }, 3000);
        return () => clearTimeout(timer);
    };

    // Debounced product search
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (productSearchTerm.trim() === '') {
                setProductOptions([]);
                return;
            }
            setProductOptions([]);
            setProductPage(1);
            setHasMoreProducts(true);
            setIsSearchingProducts(true);

            axios.get(`https://demo.algosofttech.com/api/products/search?query=${productSearchTerm}&page=1`)
                .then(response => {
                    const fetchedProducts = response.data.map((product: any) => ({
                        value: product.Name,
                        label: `${product.SKU} - ${product.Name}`,
                    }));
                    setProductOptions(fetchedProducts);
                    // If we get fewer results than a full page, or 0, assume no more pages
                    if (response.data.length === 0) {
                        setHasMoreProducts(false);
                    }
                })
                .catch(error => {
                    console.error("Error fetching products:", error);
                    showToastMessage("Failed to fetch products.", "destructive");
                    setHasMoreProducts(false);
                })
                .finally(() => {
                    setIsSearchingProducts(false);
                });
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [productSearchTerm]);

    const loadMoreProducts = () => {
        if (isSearchingProducts || isLoadingMoreProducts || !hasMoreProducts) {
            return;
        }

        const nextPage = productPage + 1;
        setIsLoadingMoreProducts(true);
        axios.get(`https://demo.algosofttech.com/api/products/search?query=${productSearchTerm}&page=${nextPage}`)
            .then(response => {
                const newProducts = response.data.map((product: any) => ({
                    value: product.Name,
                    label: `${product.SKU} - ${product.Name}`,
                }));
                setProductOptions(prev => [...prev, ...newProducts]);
                setProductPage(nextPage);
                if (response.data.length === 0) {
                    setHasMoreProducts(false);
                }
            })
            .catch(error => {
                console.error("Error fetching more products:", error);
                showToastMessage("Failed to fetch more products.", "destructive");
                setHasMoreProducts(false);
            })
            .finally(() => {
                setIsLoadingMoreProducts(false);
            });
    };

    const handleProductFieldChange = (id: number, fieldName: keyof ProductItem, newValue: string | number) => {
        setAddedProducts(prevProducts =>
            prevProducts.map(product => {
                if (product.id === id) {
                    const updatedProduct = { ...product, [fieldName]: newValue };

                    const newSubTotal = (typeof updatedProduct.salePrice === 'number' ? updatedProduct.salePrice : 0) * (typeof updatedProduct.quantity === 'number' ? updatedProduct.quantity : 0);

                    let calculatedDiscountAmount = 0;
                    const discVal = typeof updatedProduct.discountValue === 'number' ? updatedProduct.discountValue : 0;

                    if (updatedProduct.discountType === 'Percentage') {
                        calculatedDiscountAmount = newSubTotal * (discVal / 100);
                    } else { // 'Flat'
                        calculatedDiscountAmount = discVal;
                    }

                    const newNetAmt = newSubTotal - calculatedDiscountAmount;

                    return {
                        ...updatedProduct,
                        subTotal: newSubTotal,
                        netAmt: newNetAmt,
                    };
                }
                return product;
            })
        );
    };


    const handleAddProduct = () => {
        if (!currentProduct) {
            showToastMessage("Product is a required field.", "destructive");
            return;
        }
        if (typeof currentQuantity !== 'number' || currentQuantity <= 0) {
            showToastMessage("Quantity must be a positive number.", "destructive");
            return;
        }
        if (typeof currentSalePrice !== 'number' || currentSalePrice <= 0) {
            showToastMessage("Sale Price must be a positive number.", "destructive");
            return;
        }

        const itemSubTotal = (currentSalePrice as number) * (currentQuantity as number);
        let calculatedDiscountAmount = 0;
        const discVal = typeof currentDiscountValue === 'number' ? currentDiscountValue : 0;

        if (currentDiscountType === 'Percentage') {
            calculatedDiscountAmount = itemSubTotal * (discVal / 100);
        } else {
            calculatedDiscountAmount = discVal;
        }

        const itemNetAmt = itemSubTotal - calculatedDiscountAmount;

        const newProduct: ProductItem = {
            id: addedProducts.length + 1,
            product: currentProduct,
            description: currentProductDescription,
            packing: currentPacking,
            color: currentColor,
            scanBarCode: currentScanBarCode,
            salePrice: currentSalePrice as number,
            carton: typeof currentCarton === 'number' ? currentCarton : 0,
            quantity: currentQuantity as number,
            availableQuantity: typeof currentAvailableQuantity === 'number' ? currentAvailableQuantity : 0,
            subTotal: itemSubTotal,
            discountType: currentDiscountType,
            discountValue: discVal,
            sTax: 0,
            netAmt: itemNetAmt,
        };
        setAddedProducts([...addedProducts, newProduct]);
        showToastMessage("Product added successfully!", "default");
        setCurrentProduct('');
        setCurrentProductDescription('');
        setCurrentPacking('');
        setCurrentColor('');
        setCurrentScanBarCode('');
        setCurrentSalePrice(0);
        setCurrentCarton(0);
        setCurrentQuantity(0);
        setCurrentAvailableQuantity(0);
        setCurrentDiscountType('Flat');
        setCurrentDiscountValue(0);
    };

    const handleDeleteProduct = (id: number) => {
        setAddedProducts(addedProducts.filter(product => product.id !== id));
        showToastMessage("Product deleted successfully!", "default");
    };

    const handleAddExpense = () => {
        const expenseAmountNum = currentExpenseAmount === '' ? 0 : Number(currentExpenseAmount);

        if (!currentExpense) {
            showToastMessage("Expense is a required field.", "destructive");
            return;
        }
        if (expenseAmountNum <= 0) {
            showToastMessage("Amount must be a positive number.", "destructive");
            return;
        }
        if (!currentPaidBy) {
            showToastMessage("Paid By is a required field.", "destructive");
            return;
        }

        const newExpense: ExpenseItem = {
            id: addedExpenses.length + 1,
            expense: currentExpense,
            amount: expenseAmountNum,
            paidBy: currentPaidBy,
            note: currentNote,
            ...(currentPaidBy === 'By Own' && { expensePaymentMethod }),
            ...(currentPaidBy === 'By Own' && (expensePaymentMethod === 'CHEQUE' || expensePaymentMethod === 'BANK TRANSFER') && {
                bankName: currentExpenseBank,
                branchName: currentExpenseBranch,
                chequeNo: currentExpenseChequeNo,
                chequeDate: currentExpenseChequeDate,
                chequeCashDate: currentExpenseChequeCashDate,
            }),
        };
        setAddedExpenses([...addedExpenses, newExpense]);
        showToastMessage("Expense added successfully!", "default");

        // Reset states
        setCurrentExpense('');
        setCurrentExpenseAmount('');
        setCurrentPaidBy('');
        setCurrentNote('');
        setExpensePaymentMethod('');
        setCurrentExpenseBank('');
        setCurrentExpenseBranch('');
        setCurrentExpenseChequeNo('');
        setCurrentExpenseChequeDate('');
        setCurrentExpenseChequeCashDate('');
    };

    const handleDeleteExpense = (id: number) => {
        setAddedExpenses(addedExpenses.filter(expense => expense.id !== id));
        showToastMessage("Expense deleted successfully!", "default");
    };

    const handleSearchInvoice = () => {
        showToastMessage(`Searching for invoice: ${searchInvoiceTerm}`, "default");
        setShowSearchInvoiceModal(true);
    };

    const handleSelectInvoiceRow = (id: number) => {
        setInvoiceSearchResults(prev =>
            prev.map(item =>
                item.id === id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const handleSelectAllInvoices = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;
        setInvoiceSearchResults(prev =>
            prev.map(item => ({ ...item, selected: isChecked }))
        );
    };

    const handleGetSelectedInvoiceRows = () => {
        const selectedRows = invoiceSearchResults.filter(item => item.selected);
        if (selectedRows.length > 0) {
            showToastMessage(`Selected ${selectedRows.length} invoice row(s).`, "default");
            console.log("Selected Invoice Rows:", selectedRows);
            setShowSearchInvoiceModal(false);
        } else {
            showToastMessage("No invoice rows selected.", "destructive");
        }
    };

    const handleAddVehicleInformation = () => {
        showToastMessage("Vehicle information added successfully!", "default");
        console.log("Adding vehicle information:", vehicleInfo);
        setShowVehicleInfoModal(false);
    };

    const handlePaymentTypeChange = (type: typeof paymentType) => {
        setPaymentType(type);
        setCashPaymentMethod('');
        setCashCustomerName('');
        setCashMobileNo('');
        setCashTRN('');
        setBankName('');
        setBranchName('');
        setChequeNo('');
        setChequeDate('');
        setChequeCashDate('');
    };

    const handleSave = () => {
        if (!customer) {
            showToastMessage("Customer is a required field for the invoice.", "destructive");
            return;
        }
        if (!salesman) {
            showToastMessage("Salesman is a required field for the invoice.", "destructive");
            return;
        }
        if (addedProducts.length === 0) {
            showToastMessage("Please add at least one product to the invoice.", "destructive");
            return;
        }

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
            vat: typeof vat === 'number' ? vat : 0,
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
            products: addedProducts.map(product => ({
                ...product,
                discountType: product.discountType,
                discountValue: typeof product.discountValue === 'number' ? product.discountValue : 0,
            })),
            furtherDiscountType,
            furtherDiscountValue: typeof furtherDiscountValue === 'number' ? furtherDiscountValue : 0,
            expenses: addedExpenses,
            vehicleInfo: showVehicleInfoModal ? {
                ...vehicleInfo,
                oilMileage: typeof vehicleInfo.oilMileage === 'number' ? vehicleInfo.oilMileage : 0,
                currentMileage: typeof vehicleInfo.currentMileage === 'number' ? vehicleInfo.currentMileage : 0,
                dueMileage: typeof vehicleInfo.dueMileage === 'number' ? vehicleInfo.dueMileage : 0,
                averageMileage: typeof vehicleInfo.averageMileage === 'number' ? vehicleInfo.averageMileage : 0,
            } : null,
            subTotal,
            totalProductDiscount,
            furtherDiscountAmount,
            totalVAT,
            netAmount,
            totalExpenseAmount,
        };
        onSave(invoiceData);
        showToastMessage("Invoice saved successfully!", "default");
    };

    return (
        <div className="w-full" style={{ maxWidth: '100%', height: '100%' }}>
            {showToast && toastMessage && (
                <div className={`fixed top-4 right-4 z-50 p-4 rounded-md shadow-lg text-white
                    ${toastVariant === 'destructive' ? 'bg-red-500' : 'bg-green-500'}`}>
                    {toastMessage}
                </div>
            )}

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Add Customer Invoice</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Bill No.</label>
                        <Input readOnly value={billNo} onChange={(e) => setBillNo(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Transaction Id</label>
                        <Input readOnly value={transactionId} onChange={(e) => setTransactionId(e.target.value)} />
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
                        <SearchableSelect options={countryOptions} placeholder="Select Country" value={sourceOfSupply} onChange={(val) => setSourceOfSupply(val as string)} />
                    </div>
                </div>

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

                    {(paymentType === 'Cash' || paymentType === 'Cash Return') && (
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
                                        <SearchableSelect options={bankOptions} placeholder="Select Bank" value={bankName} onChange={(val) => setBankName(val as string)} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Branch</label>
                                        <SearchableSelect options={branchOptions} placeholder="Select Branch" value={branchName} onChange={(val) => setBranchName(val as string)} />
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
                                <SearchableSelect
                                    options={vatOptions}
                                    placeholder="Select VAT %"
                                    value={String(vat)}
                                    onChange={(val) => setVat(Number(val))}
                                    className="w-32"
                                />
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

                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-4">
                        <div className="lg:col-span-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Product</label>
                                <SearchableSelect
                                    options={productOptions}
                                    placeholder="Select Product"
                                    value={currentProduct}
                                    onChange={(val) => setCurrentProduct(val as string)}
                                    onSearchTermChange={setProductSearchTerm}
                                    isSearching={isSearchingProducts}
                                    onLoadMore={loadMoreProducts}
                                    hasMore={hasMoreProducts}
                                    isLoadingMore={isLoadingMoreProducts}
                                />
                            </div>
                        </div>
                        <div className="lg:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <Input placeholder="Description" value={currentProductDescription} onChange={(e) => setCurrentProductDescription(e.target.value)} />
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
                            }} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Type of Discount</label>
                            <SearchableSelect
                                options={productDiscountTypeOptions}
                                placeholder="Select Type"
                                value={currentDiscountType}
                                onChange={(val) => setCurrentDiscountType(val as 'Flat' | 'Percentage')}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Discount Value</label>
                            <Input type="number" placeholder="0" value={currentDiscountValue} onChange={(e) => setCurrentDiscountValue(handleNumberInputChange(e))} />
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

                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sr #</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Packing</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Color</th>
                                    <th className="px-8 py-2 text-left text-xs font-medium text-gray-500 uppercase">Carton</th>
                                    <th className="px-10 py-2 text-left text-xs font-medium text-gray-500 uppercase">Qty</th>
                                    <th className="px-10 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sale Price</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sub Total</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Disc. Type</th>
                                    <th className="px-10 py-2 text-left text-xs font-medium text-gray-500 uppercase">Disc. Value</th>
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
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                                <Input
                                                    type="text"
                                                    value={item.description}
                                                    onChange={(e) => handleProductFieldChange(item.id, 'description', e.target.value)}
                                                    className="p-1 text-sm w-48"
                                                />
                                            </td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.packing || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.color || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                                <Input
                                                    type="number"
                                                    value={item.carton}
                                                    onChange={(e) => handleProductFieldChange(item.id, 'carton', handleNumberInputChange(e))}
                                                    className="p-1 text-sm w-20"
                                                />
                                            </td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                                <Input
                                                    type="number"
                                                    value={item.quantity}
                                                    onChange={(e) => handleProductFieldChange(item.id, 'quantity', handleNumberInputChange(e))}
                                                    className="p-1 text-sm w-20"
                                                />
                                            </td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                                <Input
                                                    type="number"
                                                    value={item.salePrice}
                                                    onChange={(e) => handleProductFieldChange(item.id, 'salePrice', handleNumberInputChange(e))}
                                                    className="p-1 text-sm w-24"
                                                />
                                            </td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.subTotal.toFixed(2)}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.discountType}</td> {/* Display discount type */}
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                                                <Input
                                                    type="number"
                                                    value={item.discountValue}
                                                    onChange={(e) => handleProductFieldChange(item.id, 'discountValue', handleNumberInputChange(e))}
                                                    className="p-1 text-sm w-24"
                                                />
                                            </td>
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

                <div className="mb-6 p-4 border rounded-lg bg-gray-50">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Invoice Summary</h2>

                    <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Type of Further Discount</label>
                            <SearchableSelect
                                options={productDiscountTypeOptions}
                                placeholder="Select Type"
                                value={furtherDiscountType}
                                onChange={(val) => setFurtherDiscountType(val as 'Flat' | 'Percentage')}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                {furtherDiscountType === 'Percentage' ? 'Further Discount Percentage (%)' : 'Further Discount Value'}
                            </label>
                            <Input type="number" placeholder="0" value={furtherDiscountValue} onChange={(e) => setFurtherDiscountValue(handleNumberInputChange(e))} className="w-full" />
                        </div>
                    </div>


                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            <div className="bg-blue-50 p-4 rounded-md flex justify-between items-center shadow-sm">
                                <span className="text-sm font-medium text-blue-800">Sub Total:</span>
                                <span className="text-lg font-semibold text-blue-900">{subTotal.toFixed(2)}</span>
                            </div>
                            <div className="bg-purple-50 p-4 rounded-md flex justify-between items-center shadow-sm">
                                <span className="text-sm font-medium text-purple-800">Product Discounts:</span>
                                <span className="text-lg font-semibold text-purple-900">{totalProductDiscount.toFixed(2)}</span>
                            </div>
                            <div className="bg-yellow-50 p-4 rounded-md flex justify-between items-center shadow-sm">
                                <span className="text-sm font-medium text-yellow-800">Further Discount:</span>
                                <span className="text-lg font-semibold text-yellow-900">{furtherDiscountAmount.toFixed(2)}</span>
                            </div>
                            <div className="bg-red-50 p-4 rounded-md flex justify-between items-center shadow-sm">
                                <span className="text-sm font-medium text-red-800">VAT ({typeof vat === 'number' ? vat : 0}%):</span>
                                <span className="text-lg font-semibold text-red-900">{totalVAT.toFixed(2)}</span>
                            </div>
                            <div className="col-span-full bg-indigo-100 p-2 rounded-md flex justify-between items-center shadow-md border-t-2 border-indigo-300 mt-4">
                                <span className="text-base font-bold text-indigo-800">Net Amount:</span>
                                <span className="text-xl font-extrabold text-indigo-900">{netAmount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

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
                            <SearchableSelect options={paidByOptions} placeholder="Select Paid By" value={currentPaidBy} onChange={(val) => {
                                setCurrentPaidBy(val as string);
                                setExpensePaymentMethod(''); // Reset payment method when Paid By changes
                                setCurrentExpenseBank('');
                                setCurrentExpenseBranch('');
                                setCurrentExpenseChequeNo('');
                                setCurrentExpenseChequeDate('');
                                setCurrentExpenseChequeCashDate('');
                            }} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Note</label>
                            <Input placeholder="Note" value={currentNote} onChange={(e) => setCurrentNote(e.target.value)} />
                        </div>

                        {currentPaidBy === 'By Own' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Payment Type (By Own)</label>
                                <SearchableSelect
                                    options={paymentMethodOptions}
                                    placeholder="Select Payment Type"
                                    value={expensePaymentMethod}
                                    onChange={(val) => {
                                        setExpensePaymentMethod(val as string);
                                        // Reset bank/cheque details if payment method changes
                                        setCurrentExpenseBank('');
                                        setCurrentExpenseBranch('');
                                        setCurrentExpenseChequeNo('');
                                        setCurrentExpenseChequeDate('');
                                        setCurrentExpenseChequeCashDate('');
                                    }}
                                />
                            </div>
                        )}

                        {currentPaidBy === 'By Own' && (expensePaymentMethod === 'CHEQUE' || expensePaymentMethod === 'BANK TRANSFER') && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Bank</label>
                                    <SearchableSelect options={bankOptions} placeholder="Select Bank" value={currentExpenseBank} onChange={(val) => setCurrentExpenseBank(val as string)} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Branch</label>
                                    <SearchableSelect options={branchOptions} placeholder="Select Branch" value={currentExpenseBranch} onChange={(val) => setCurrentExpenseBranch(val as string)} />
                                </div>
                                {/* Cheque specific fields */}
                                {expensePaymentMethod === 'CHEQUE' && (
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

                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Sr #</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Expense</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Paid By</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Payment Method</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Bank Name</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Branch Name</th>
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
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.expensePaymentMethod || '-'}</td> {/* Display new field */}
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.bankName || '-'}</td>
                                            <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{item.branchName || '-'}</td>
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
                                        <td colSpan={12} className="px-4 py-2 text-center text-sm text-gray-500">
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
                            <SearchableSelect
                                options={invoiceNumberOptions}
                                placeholder="Select Invoice No."
                                value={searchInvoiceTerm}
                                onChange={(val) => setSearchInvoiceTerm(val as string)}
                                className="flex-grow"
                            />
                            <button
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-md inline-flex items-center shadow-sm"
                                onClick={() => { showToastMessage("Searching invoice...", "default"); }}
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
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                            <input
                                                type="checkbox"
                                                className="form-checkbox text-blue-600 ml-5"
                                                onChange={handleSelectAllInvoices}
                                                checked={invoiceSearchResults.every(item => item.selected)}
                                            />
                                        </th>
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
