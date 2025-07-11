
import { useState } from 'react';
import { ChevronDown, ChevronRight, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface MenuItem {
  title: string;
  icon?: string;
  children?: string[];
}

const menuItems: MenuItem[] = [
  { title: 'ACADEMIC', children: ['Students', 'Classes', 'Subjects', 'Exams'] },
  { title: 'ACADEMIC SETUP', children: ['School Setup', 'Grade Setup', 'Subject Setup'] },
  { title: 'ACCOUNTS', children: ['Chart of Accounts', 'Transactions', 'Reports'] },
  { title: 'ASSET MANAGEMENT', children: ['Assets', 'Maintenance', 'Depreciation'] },
  { title: 'ATTENDANCE', children: ['Student Attendance', 'Staff Attendance', 'Reports'] },
  { title: 'CRM', children: ['Customers', 'Leads', 'Opportunities'] },
  { title: 'DASHBOARD' },
  { title: 'EMPLOYEE SELF SERVICE', children: ['Profile', 'Leave Request', 'Payslip'] },
  { title: 'FEEDBACK', children: ['Student Feedback', 'Parent Feedback', 'Staff Feedback'] },
  { title: 'FRONT OFFICE', children: ['Reception', 'Visitors', 'Appointments'] },
  { title: 'HRIS', children: ['Employees', 'Departments', 'Positions'] },
  { title: 'HRIS SETUP', children: ['Employee Setup', 'Department Setup', 'Position Setup'] },
  { title: 'INVENTORY', children: ['Items', 'Stock', 'Movements'] },
  { title: 'INVENTORY SETUP', children: ['Categories', 'Units', 'Locations'] },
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
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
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

      <nav className="p-2 space-y-1 overflow-y-auto h-full">
        {menuItems.map((item) => (
          <div key={item.title}>
            <button
              onClick={() => item.children && toggleExpanded(item.title)}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <span className={collapsed ? 'hidden' : 'truncate'}>
                {item.title}
              </span>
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
                    className="w-full text-left px-3 py-1 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                  >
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
