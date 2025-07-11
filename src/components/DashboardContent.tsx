import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Monitor, FileText, ShoppingCart, Book, Package, Users, TrendingUp, DollarSign } from 'lucide-react';

const dailySalesData = [
  { date: '17/06', sales: 0 },
  { date: '18/06', sales: 0 },
  { date: '21/06', sales: 0 },
  { date: '22/06', sales: 0 },
  { date: '26/06', sales: 0 },
  { date: '21/06', sales: 50000 },
  { date: '26/06', sales: 0 },
  { date: '01/07', sales: 0 },
  { date: '03/07', sales: 0 },
  { date: '18/07', sales: 240000 },
  { date: '31/07', sales: 50000 },
  { date: '14/07', sales: 40000 },
];

const topCustomersData = [
  { name: 'Customer A', value: 4000000 },
  { name: 'Customer B', value: 3500000 },
  { name: 'Customer C', value: 3000000 },
  { name: 'Customer D', value: 2500000 },
  { name: 'Customer E', value: 2000000 },
];

const payablesReceivablesData = [
  { name: 'Payables', value: 40, color: '#FF6B35' }, // Orange
  { name: 'Receivables', value: 60, color: '#1E293B' }, // Dark Slate
];

const moduleCards = [
  { title: 'Smart POS', icon: Monitor, color: 'bg-blue-100 text-blue-600' },
  { title: 'Customer Invoice', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  { title: 'GRN Purchase', icon: ShoppingCart, color: 'bg-green-100 text-green-600' },
  { title: 'Day Book', icon: Book, color: 'bg-indigo-100 text-indigo-600' },
  { title: 'Purchase Order', icon: Package, color: 'bg-orange-100 text-orange-600' },
  { title: 'Sale Order', icon: TrendingUp, color: 'bg-pink-100 text-pink-600' },
  { title: 'Scrap Sale', icon: DollarSign, color: 'bg-teal-100 text-teal-600' },
  { title: 'Demand Note Order', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  { title: 'Inter Store Transfer', icon: Package, color: 'bg-yellow-100 text-yellow-600' },
  { title: 'Product', icon: Package, color: 'bg-gray-100 text-gray-600' },
  { title: 'Stock', icon: Users, color: 'bg-blue-100 text-blue-600' },
  { title: 'Performa Invoice', icon: FileText, color: 'bg-green-100 text-green-600' },
  { title: 'Reports', icon: TrendingUp, color: 'bg-red-100 text-red-600' },
  { title: 'Employee Payment', icon: Users, color: 'bg-orange-100 text-orange-600' },
  { title: 'Delivery Order', icon: Package, color: 'bg-blue-100 text-blue-600' },
  { title: 'Inward Gate Pass', icon: FileText, color: 'bg-indigo-100 text-indigo-600' },
  { title: 'Outward Gate Pass', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  { title: 'Gate Pass', icon: FileText, color: 'bg-yellow-100 text-yellow-600' },
];

const DashboardContent = () => {
  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen font-sans">
      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {moduleCards.map((card, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200 cursor-pointer rounded-lg">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className={`p-3 rounded-full ${card.color} mb-3`}> {/* Changed to rounded-full for icon background */}
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-sm text-gray-800">{card.title}</h3> {/* Adjusted font weight and color */}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 10 Customers Chart */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-blue-50 py-3 px-4 rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-blue-700 text-lg font-semibold">Top 10 Customers</CardTitle> {/* Adjusted font size and weight */}
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCustomersData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
                <Bar dataKey="value" fill="#60A5FA" radius={[4, 4, 0, 0]} /> {/* Added border radius to bars */}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Daily Sales Chart */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-orange-50 py-3 px-4 rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-orange-700 text-lg font-semibold">Daily Sales</CardTitle> {/* Adjusted font size and weight */}
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <YAxis tickFormatter={(value) => `$${value.toLocaleString()}`} tickLine={false} axisLine={false} style={{ fontSize: '12px' }} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
                <Line type="monotone" dataKey="sales" stroke="#FF6B35" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Data Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gate Pass Table */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-blue-50 py-3 px-4 rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-blue-700 text-lg font-semibold">Gate Pass</CardTitle> {/* Adjusted font size and weight */}
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200"> {/* Added divide-y for horizontal lines */}
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sr #</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pass No.</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">1</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">2025011711</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">14-January-2025</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">Zain Abid</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-3 py-1">Update</Button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">2</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">2025011712</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">17-January-2025</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">56</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-3 py-1">Update</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Customer Payment Reminder */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-orange-50 py-3 px-4 flex flex-row items-center justify-between rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-orange-700 text-lg font-semibold">Customer Payment Reminder</CardTitle> {/* Adjusted font size and weight */}
            <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-md px-4 py-2 text-sm">+ Add Reminder</Button> {/* Adjusted button padding and text size */}
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200"> {/* Added divide-y for horizontal lines */}
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sr #</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">1</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">Customer 6</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">28-January-2025</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">BANK TRANSFER</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">10,000.00</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-3 py-1">Update</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payables/Receivables Pie Chart */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-blue-50 py-3 px-4 rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-blue-700 text-lg font-semibold">Payables/Receivables</CardTitle> {/* Adjusted font size and weight */}
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={payablesReceivablesData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {payablesReceivablesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value}%`, name]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-700">Payables</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-slate-800 rounded-full mr-2"></div>
                <span className="text-sm text-gray-700">Receivables</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cash In Hand */}
        <Card className="rounded-lg shadow-md">
          <CardHeader className="bg-blue-50 py-3 px-4 rounded-t-lg"> {/* Adjusted padding and rounded corners */}
            <CardTitle className="text-blue-700 text-lg font-semibold">Cash In Hand</CardTitle> {/* Adjusted font size and weight */}
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-5"> {/* Increased space-y for more vertical spacing */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-base">Opening Balance</span> {/* Adjusted text size */}
                <span className="font-semibold text-gray-900 text-base">15,000.00</span> {/* Adjusted text size */}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 text-base">Added Balance</span> {/* Adjusted text size */}
                <span className="font-semibold text-gray-900 text-base">5,000.00</span> {/* Adjusted text size */}
              </div>
              <hr className="border-gray-200" /> {/* Added border color to hr */}
              <div className="flex justify-between items-center text-xl font-bold text-gray-900"> {/* Adjusted font size and color */}
                <span>Total</span>
                <span>20,000.00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardContent;
