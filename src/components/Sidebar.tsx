import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, Menu } from 'lucide-react'; // Assuming lucide-react is available

// Re-implementing a simple Button component using Tailwind CSS for self-containment
// If you have shadcn/ui setup, you can remove this and uncomment your original import
const Button = ({ onClick, variant, size, className, children }) => {
  // Removed 'justify-center' from baseClasses to allow 'justify-start' to override easily
  let baseClasses = "inline-flex items-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  if (variant === "ghost") {
    baseClasses += " hover:bg-gray-100 hover:text-gray-900";
  }
  if (size === "sm") {
    baseClasses += " h-8 px-3";
  }
  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
};

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  title: string;
  icon?: any; // Lucide icon component
  children?: string[];
}

const menuItems: MenuItem[] = [
  { title: 'ACADEMIC', children: ['Subjects'] },
  { title: 'ACADEMIC SETUP', children: ['Program Type', 'Academic Program', 'Class', 'Section'] },
  { title: 'ACCOUNTS', children: ['Cutomer Payment', 'Vendor Payment', 'Account Group', 'Account Nature','Chart of Account', 'Journal Voucher', 'Employee Payment', 'Ledger Enteries', 'Cash Payment Voucher', 'Cash Receipt Voucher', 'Bank Payment Voucher', 'Bank Receipt Voucher', 'Naration', 'Voucher Type'] },
  { title: 'ASSET MANAGEMENT', children: ['Asset Type', 'Asset Status', 'Asset Location', 'Asset Sub Type'] },
  { title: 'ATTENDANCE', children: ['Holiday', 'Leave Type', 'Shift', 'Employee Shift'] },
  { title: 'CRM', children: ['Lead Type', 'Lead Source', 'Lead Status', 'Leads Management'] },
  { title: 'DASHBOARD', children: ['Admin Dashboard', 'POS Dashboard', 'Production Dashboard', 'Factory Dashboard', 'Store Dashboard'] },
  { title: 'EMPLOYEE SELF SERVICE', children: ['Loan Request', 'Expense Request', 'Leave Request'] },
  { title: 'FEEDBACK', children: ['Feedback Type', 'Feedback Source'] },
  { title: 'FRONT OFFICE', children: ['Call Type', 'Visitor Purpose', 'Visitor Book', 'Call Log','Postal Dispatch','Postal Receive', 'Admission Enquiry', 'Admission Enquiry Source', 'Admission Enquiry Reference'] },
  { title: 'HRIS', children: ['Employee'] },
  { title: 'HRIS SETUP', children: ['Department', 'Groups', 'Designation', 'HR Document Type', 'HR Document Status', 'Nationality', 'Resign Reason', 'Institute', 'Religion', 'Industry', 'Interest', 'Skill', 'Relations', 'Grades', 'Profession', 'Employee Type'] },
  { title: 'INVENTORY', children: ['Credit Customer', 'Vendor', 'Product', 'Goods Receiving Notes', 'Stock Adjustment', 'Purchase Order', 'Product Search', 'Monthly Stock Adjustment', 'Gate Pass', 'price List', 'Store Requisition', 'Store Requisition Issue', 'Outward Gate Pass', 'Inward Gate Pass', 'Sale Order', 'Demand Note', 'Purchase Request'] },
  { title: 'INVENTORY SETUP', children: ['Category', 'Brand', 'Unit', 'Attribute', 'Payement Method', 'Product Type', 'Vehicle', 'Shades', 'Packing'] },
  { title: 'PAYROLL', children: ['Employee Weekly Payement', 'Employee Advance Payement', 'Alllowance', 'Deduction', 'Employee Allowance', 'Employee Deduction', 'Loan Type', 'Income Tax Slab']},
  {title: 'POINT OF SALE', children: ['Expense Type', 'Daily Store Expense', 'Customer Invoice', 'Reports', 'Credit Sale', 'Return Sale', 'Performa Invoice', 'Delivery Order', 'Scrap Sale Type', 'Scrap Sale', 'POS Stock Adjustment', 'Bank Cash Deposit']},
  {title: 'PRODUCTION', children: ['Production Order', 'Bill of Material']},
  {title: 'PROPERTY MANAGEMENT', children: ['Property Categeroy', 'Property Type', 'Property Status', 'Street', 'Ploat/Flat', 'Ploat/Flat Code', 'Plot/Flat Nature', 'Block/Portion', 'Sector/Unit', 'Member Status']},
  {title: 'SECURITY', children: ['Forms', 'Role', 'Users', 'Module']},
  {title: 'SETTINGS', children: ['POS Settings', 'Branch', 'Tax Rate', 'Warehouse', 'Manage Banks', 'Bank Branches', 'Country', 'Payment Terms', 'Year', 'Month', 'Fort Night', 'Week', 'Gate Pass Type', 'Notification Type']}
];

const Sidebar = ({ collapsed, onToggle }: SidebarProps) => {
  // State to keep track of the currently expanded item's title
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  // Ref to measure the height of the dropdown content for smooth transition
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const toggleExpanded = (title: string) => {
    // If the clicked item is already expanded, collapse it.
    // Otherwise, expand the clicked item and collapse any other expanded item.
    setExpandedItem(prev => (prev === title ? null : title));
  };

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} h-screen flex flex-col`}>
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={onToggle}
          variant="ghost"
          size="sm"
          className="w-full justify-start" // This ensures the icon is at the start
        >
          <Menu className="w-4 h-4" />
        </Button>
      </div>

      <nav className="p-2 space-y-1 overflow-y-auto flex-1">
        {menuItems.map((item) => {
          const isExpanded = expandedItem === item.title;
          return (
            <div key={item.title}>
              <button
                onClick={() => item.children && toggleExpanded(item.title)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors ${
                  collapsed ? 'justify-center' : ''
                }`}
              >
                {!collapsed && (
                  <span className="flex items-center">
                    <span className="truncate">{item.title}</span>
                  </span>
                )}
                {collapsed && (
                  <span className="flex justify-center w-full">
                    {item.icon ? (
                      <item.icon className="w-4 h-4" />
                    ) : (
                      // Fallback for collapsed state if no icon, show first letter
                      <span className="text-xs font-semibold">{item.title.charAt(0)}</span>
                    )}
                  </span>
                )}

                {!collapsed && item.children && (
                  isExpanded ?
                    <ChevronDown className="w-4 h-4 transition-transform duration-300" /> :
                    <ChevronRight className="w-4 h-4 transition-transform duration-300" />
                )}
              </button>

              {/* Dropdown content with smooth transition */}
              <div
                style={{
                  maxHeight: isExpanded ? (contentRefs.current[item.title]?.scrollHeight || 0) + 'px' : '0px',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease-in-out', // Smooth transition
                }}
                ref={el => contentRefs.current[item.title] = el}
              >
                {!collapsed && item.children && (
                  <div className="ml-4 space-y-1 py-1"> {/* Added py-1 for spacing */}
                    {item.children.map((child) => (
                      <button
                        key={child}
                        className="w-full text-left px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors flex items-center group"
                      >
                        {/* Simplified bullet point for sub-items */}
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover:bg-blue-600 transition-colors duration-150"></span>
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
