import { useState } from 'react';
import { ChevronDown, ChevronRight, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  title: string;
  icon?: any; // Changed to 'any' to allow Lucide React components which might not have explicit 'className' in their direct type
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
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} h-screen flex flex-col`}>
      <div className="p-4 border-b border-gray-200">
        <Button
          onClick={onToggle}
          variant="ghost"
          size="sm"
          className="w-full justify-start"
        >
          <Menu className="w-4 h-4" />
        </Button>
      </div>

      <nav className="p-2 space-y-1 overflow-y-auto flex-1">
        {menuItems.map((item) => (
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
                  {/* Correctly render the icon component when collapsed */}
                  {item.icon ? (
                    <item.icon className="w-4 h-4" />
                  ) : (
                    item.title.charAt(0)
                  )}
                </span>
              )}

              {!collapsed && item.children && (
                expandedItems[item.title] ?
                  <ChevronDown className="w-4 h-4" /> :
                  <ChevronRight className="w-4 h-4" />
              )}
            </button>

            {!collapsed && item.children && expandedItems[item.title] && (
              <div className="ml-4 space-y-1">
                {item.children.map((child) => (
                  <button
                    key={child}
                    // Added 'group' class to the button to enable group-hover
                    className="w-full text-left px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors flex items-center group"
                  >
                    {/* Dot for subheadings (children) with conditional styling and hover effect */}
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-2 transition-colors duration-150
                        ${expandedItems[item.title]
                          ? 'border border-blue-500 bg-transparent' // Empty when parent expanded
                          : 'bg-blue-500' // Filled when parent collapsed
                        }
                        group-hover:bg-blue-500 group-hover:border-blue-500` // Always filled on hover
                      }
                    ></span>
                    {child}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
