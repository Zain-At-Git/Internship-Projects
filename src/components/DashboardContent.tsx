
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
  { name: 'Payables', value: 40, color: '#FF6B35' },
  { name: 'Receivables', value: 60, color: '#1E293B' },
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
    <div className="space-y-6">
      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {moduleCards.map((card, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className={`p-3 rounded-lg ${card.color} mb-3`}>
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-sm text-gray-700">{card.title}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 10 Customers Chart */}
        <Card>
          <CardHeader className="bg-blue-100">
            <CardTitle className="text-blue-800">Top 10 Customers</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCustomersData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
                <Bar dataKey="value" fill="#60A5FA" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Daily Sales Chart */}
        <Card>
          <CardHeader className="bg-orange-100">
            <CardTitle className="text-orange-800">Daily Sales</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']} />
                <Line type="monotone" dataKey="sales" stroke="#FF6B35" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Data Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gate Pass Table */}
        <Card>
          <CardHeader className="bg-blue-100">
            <CardTitle className="text-blue-800">Gate Pass</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Sr #</th>
                    <th className="text-left py-2">Pass No.</th>
                    <th className="text-left py-2">Date</th>
                    <th className="text-left py-2">Driver Name</th>
                    <th className="text-left py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">1</td>
                    <td className="py-2">2025011711</td>
                    <td className="py-2">14-January-2025</td>
                    <td className="py-2">Zain Abid</td>
                    <td className="py-2">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600">Update</Button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">2</td>
                    <td className="py-2">2025011712</td>
                    <td className="py-2">17-January-2025</td>
                    <td className="py-2">56</td>
                    <td className="py-2">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600">Update</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Customer Payment Reminder */}
        <Card>
          <CardHeader className="bg-orange-100 flex flex-row items-center justify-between">
            <CardTitle className="text-orange-800">Customer Payment Reminder</CardTitle>
            <Button className="bg-orange-500 hover:bg-orange-600">+ Add Reminder</Button>
          </CardHeader>
          <CardContent className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Sr #</th>
                    <th className="text-left py-2">Customer</th>
                    <th className="text-left py-2">Payment Date</th>
                    <th className="text-left py-2">Payment Type</th>
                    <th className="text-left py-2">Amount</th>
                    <th className="text-left py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">1</td>
                    <td className="py-2">Customer 6</td>
                    <td className="py-2">28-January-2025</td>
                    <td className="py-2">BANK TRANSFER</td>
                    <td className="py-2">10,000.00</td>
                    <td className="py-2">
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600">Update</Button>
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
        <Card>
          <CardHeader className="bg-blue-100">
            <CardTitle className="text-blue-800">Payables/Receivables</CardTitle>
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
                >
                  {payablesReceivablesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                <span className="text-sm">Payables</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-slate-800 rounded-full mr-2"></div>
                <span className="text-sm">Receivables</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cash In Hand */}
        <Card>
          <CardHeader className="bg-blue-100">
            <CardTitle className="text-blue-800">Cash In Hand</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Opening Balance</span>
                <span className="font-semibold">15,000.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Added Balance</span>
                <span className="font-semibold">5,000.00</span>
              </div>
              <hr />
              <div className="flex justify-between items-center text-lg font-bold">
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
