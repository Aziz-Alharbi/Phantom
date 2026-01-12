import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  ArrowUp,
  ArrowDown,
  Users,
  Bed,
  CreditCard
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type TimeRange = '7days' | '30days' | '90days' | 'custom';

interface RevenueData {
  date: string;
  revenue: number;
  bookings: number;
}

interface RoomTypeRevenue {
  roomType: string;
  revenue: number;
  bookings: number;
  avgRate: number;
}

interface FinancialTransaction {
  id: string;
  date: string;
  description: string;
  roomType: string;
  bookingId: string;
  guestName: string;
  amount: number;
  paymentMethod: string;
  status: string;
}

export function FinancialReports() {
  const [timeRange, setTimeRange] = useState<TimeRange>('30days');
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');

  // Mock revenue trend data
  const revenueData: RevenueData[] = [
    { date: 'Jan 1', revenue: 12500, bookings: 45 },
    { date: 'Jan 5', revenue: 15800, bookings: 52 },
    { date: 'Jan 10', revenue: 18200, bookings: 58 },
    { date: 'Jan 15', revenue: 21500, bookings: 65 },
    { date: 'Jan 20', revenue: 19800, bookings: 61 },
    { date: 'Jan 25', revenue: 23400, bookings: 72 },
    { date: 'Jan 30', revenue: 25600, bookings: 78 },
  ];

  // Mock room type revenue data
  const roomTypeData: RoomTypeRevenue[] = [
    { roomType: 'Standard', revenue: 45600, bookings: 380, avgRate: 120 },
    { roomType: 'Deluxe', revenue: 68400, bookings: 380, avgRate: 180 },
    { roomType: 'Suite', revenue: 90000, bookings: 300, avgRate: 300 },
    { roomType: 'Penthouse', revenue: 75000, bookings: 150, avgRate: 500 },
  ];

  // Mock financial transactions
  const [transactions] = useState<FinancialTransaction[]>([
    {
      id: 'TXN-001',
      date: '2025-01-30',
      description: 'Room Booking Payment',
      roomType: 'Suite',
      bookingId: 'BK-1234',
      guestName: 'John Smith',
      amount: 1200,
      paymentMethod: 'Credit Card',
      status: 'Completed',
    },
    {
      id: 'TXN-002',
      date: '2025-01-30',
      description: 'Room Booking Payment',
      roomType: 'Deluxe',
      bookingId: 'BK-1235',
      guestName: 'Sarah Johnson',
      amount: 720,
      paymentMethod: 'Debit Card',
      status: 'Completed',
    },
    {
      id: 'TXN-003',
      date: '2025-01-29',
      description: 'Room Booking Payment',
      roomType: 'Penthouse',
      bookingId: 'BK-1236',
      guestName: 'Michael Brown',
      amount: 2000,
      paymentMethod: 'Bank Transfer',
      status: 'Completed',
    },
    {
      id: 'TXN-004',
      date: '2025-01-29',
      description: 'Room Booking Payment',
      roomType: 'Standard',
      bookingId: 'BK-1237',
      guestName: 'Emily Davis',
      amount: 480,
      paymentMethod: 'Credit Card',
      status: 'Completed',
    },
    {
      id: 'TXN-005',
      date: '2025-01-28',
      description: 'Room Booking Payment',
      roomType: 'Suite',
      bookingId: 'BK-1238',
      guestName: 'David Wilson',
      amount: 1500,
      paymentMethod: 'Credit Card',
      status: 'Completed',
    },
    {
      id: 'TXN-006',
      date: '2025-01-28',
      description: 'Room Booking Payment',
      roomType: 'Deluxe',
      bookingId: 'BK-1239',
      guestName: 'Lisa Anderson',
      amount: 900,
      paymentMethod: 'PayPal',
      status: 'Completed',
    },
    {
      id: 'TXN-007',
      date: '2025-01-27',
      description: 'Room Booking Payment',
      roomType: 'Standard',
      bookingId: 'BK-1240',
      guestName: 'James Taylor',
      amount: 360,
      paymentMethod: 'Credit Card',
      status: 'Pending',
    },
    {
      id: 'TXN-008',
      date: '2025-01-27',
      description: 'Room Booking Payment',
      roomType: 'Penthouse',
      bookingId: 'BK-1241',
      guestName: 'Jennifer Martinez',
      amount: 2500,
      paymentMethod: 'Bank Transfer',
      status: 'Completed',
    },
  ]);

  const handleTimeRangeChange = (value: TimeRange) => {
    setTimeRange(value);
    const today = new Date();
    
    switch (value) {
      case '7days':
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        setStartDate(weekAgo.toISOString().split('T')[0]);
        setEndDate(today.toISOString().split('T')[0]);
        break;
      case '30days':
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
        setStartDate(monthAgo.toISOString().split('T')[0]);
        setEndDate(today.toISOString().split('T')[0]);
        break;
      case '90days':
        const quarterAgo = new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000);
        setStartDate(quarterAgo.toISOString().split('T')[0]);
        setEndDate(today.toISOString().split('T')[0]);
        break;
    }
  };

  const handleExportExcel = () => {
    toast.success('Exporting financial report to Excel...');
    // In a real application, this would generate and download an Excel file
  };

  const handleExportPDF = () => {
    toast.success('Exporting financial report to PDF...');
    // In a real application, this would generate and download a PDF file
  };

  // Calculate totals
  const totalRevenue = roomTypeData.reduce((sum, item) => sum + item.revenue, 0);
  const totalBookings = roomTypeData.reduce((sum, item) => sum + item.bookings, 0);
  const avgBookingValue = Math.round(totalRevenue / totalBookings);
  
  // Calculate growth (comparing first and last data points)
  const revenueGrowth = revenueData.length > 1 
    ? ((revenueData[revenueData.length - 1].revenue - revenueData[0].revenue) / revenueData[0].revenue * 100)
    : 0;
  
  const bookingsGrowth = revenueData.length > 1
    ? ((revenueData[revenueData.length - 1].bookings - revenueData[0].bookings) / revenueData[0].bookings * 100)
    : 0;

  // Colors for charts
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  // Prepare pie chart data
  const pieChartData = roomTypeData.map((item, index) => ({
    name: item.roomType,
    value: item.revenue,
    color: COLORS[index],
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Financial Reports</h1>
          <p className="text-neutral-600">Analyze revenue performance and financial metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleExportExcel}>
            <FileSpreadsheet className="w-4 h-4 mr-2" />
            Export to Excel
          </Button>
          <Button variant="outline" onClick={handleExportPDF}>
            <FileText className="w-4 h-4 mr-2" />
            Export to PDF
          </Button>
        </div>
      </div>

      {/* Date Range Filters */}
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Calendar className="w-5 h-5 text-neutral-600" />
          <div className="flex-1 grid grid-cols-4 gap-4">
            <div>
              <Label className="text-neutral-600 mb-2 block">Time Range</Label>
              <Select value={timeRange} onValueChange={handleTimeRangeChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="start-date" className="text-neutral-600 mb-2 block">Start Date</Label>
              <Input 
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={timeRange !== 'custom'}
              />
            </div>
            <div>
              <Label htmlFor="end-date" className="text-neutral-600 mb-2 block">End Date</Label>
              <Input 
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={timeRange !== 'custom'}
              />
            </div>
            <div className="flex items-end">
              <Button className="w-full">Apply Filters</Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid-12">
        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <Badge className={revenueGrowth >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
              {revenueGrowth >= 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
              {Math.abs(revenueGrowth).toFixed(1)}%
            </Badge>
          </div>
          <p className="text-neutral-600 mb-1">Total Revenue</p>
          <p className="text-neutral-900">${totalRevenue.toLocaleString()}</p>
          <p className="text-sm text-neutral-500 mt-2">vs previous period</p>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Bed className="w-6 h-6 text-blue-600" />
            </div>
            <Badge className={bookingsGrowth >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
              {bookingsGrowth >= 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
              {Math.abs(bookingsGrowth).toFixed(1)}%
            </Badge>
          </div>
          <p className="text-neutral-600 mb-1">Total Bookings</p>
          <p className="text-neutral-900">{totalBookings.toLocaleString()}</p>
          <p className="text-sm text-neutral-500 mt-2">vs previous period</p>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-purple-600" />
            </div>
            <Badge className="bg-blue-100 text-blue-700">
              <TrendingUp className="w-3 h-3 mr-1" />
              Stable
            </Badge>
          </div>
          <p className="text-neutral-600 mb-1">Avg Booking Value</p>
          <p className="text-neutral-900">${avgBookingValue.toLocaleString()}</p>
          <p className="text-sm text-neutral-500 mt-2">per reservation</p>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <Badge className="bg-green-100 text-green-700">
              <ArrowUp className="w-3 h-3 mr-1" />
              12%
            </Badge>
          </div>
          <p className="text-neutral-600 mb-1">Occupancy Rate</p>
          <p className="text-neutral-900">78%</p>
          <p className="text-sm text-neutral-500 mt-2">current period</p>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid-12 gap-6">
        {/* Revenue Trend Chart */}
        <Card className="col-span-8 p-6">
          <h3 className="text-neutral-900 mb-6">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px'
                }}
                // formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}

                formatter={(value?: number, name?: string) => {
                  const v = value ?? 0;
                  if (name === "Revenue") return `$${v.toLocaleString()}`;
                  if (name === "Bookings") return v.toLocaleString();
                  return v;
                }}
              />
              
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Revenue Distribution Pie Chart */}
        <Card className="col-span-4 p-6">
          <h3 className="text-neutral-900 mb-6">Revenue by Room Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                // label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                label={({ name, percent }) =>
    `${name} ${(((percent ?? 0) * 100).toFixed(0))}%`
  }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px'
                }}
                // formatter={(value: number) => `$${value.toLocaleString()}`}
                formatter={(value?: number, name?: string) => {
                  const v = value ?? 0;
                  if (name === "Revenue") return `$${v.toLocaleString()}`;
                  if (name === "Bookings") return v.toLocaleString();
                  return v;
                }}
              />
              
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Room Type Revenue Bar Chart */}
        <Card className="col-span-12 p-6">
          <h3 className="text-neutral-900 mb-6">Revenue & Bookings by Room Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={roomTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="roomType" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                yAxisId="left"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px'
                }}
              //   formatter={(value: number, name: string) => {
              //     if (name === 'Revenue') return `$${value.toLocaleString()}`;
              //     if (name === 'Bookings') return value.toLocaleString();
              //     return value;
              //   }}
              // />
              formatter={(value?: number, name?: string) => {
                  const v = value ?? 0;
                  if (name === "Revenue") return `$${v.toLocaleString()}`;
                  if (name === "Bookings") return v.toLocaleString();
                  return v;
                }}
              />
              <Legend />
              <Bar 
                yAxisId="left"
                dataKey="revenue" 
                fill="#3b82f6" 
                radius={[8, 8, 0, 0]}
                name="Revenue"
              />
              <Bar 
                yAxisId="right"
                dataKey="bookings" 
                fill="#10b981" 
                radius={[8, 8, 0, 0]}
                name="Bookings"
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Room Type Performance Table */}
      <Card className="p-6">
        <h3 className="text-neutral-900 mb-4">Room Type Performance</h3>
        <div className="border border-neutral-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="text-left p-4 text-neutral-900">Room Type</th>
                <th className="text-right p-4 text-neutral-900">Revenue</th>
                <th className="text-right p-4 text-neutral-900">Bookings</th>
                <th className="text-right p-4 text-neutral-900">Avg Rate</th>
                <th className="text-right p-4 text-neutral-900">Revenue Share</th>
              </tr>
            </thead>
            <tbody>
              {roomTypeData.map((room, index) => {
                const revenueShare = (room.revenue / totalRevenue * 100).toFixed(1);
                return (
                  <tr key={index} className="border-t border-neutral-200">
                    <td className="p-4 text-neutral-900">{room.roomType}</td>
                    <td className="p-4 text-right text-neutral-900">${room.revenue.toLocaleString()}</td>
                    <td className="p-4 text-right text-neutral-600">{room.bookings}</td>
                    <td className="p-4 text-right text-neutral-600">${room.avgRate}</td>
                    <td className="p-4 text-right">
                      <Badge variant="outline" style={{ backgroundColor: COLORS[index] + '20', color: COLORS[index], borderColor: COLORS[index] }}>
                        {revenueShare}%
                      </Badge>
                    </td>
                  </tr>
                );
              })}
              <tr className="border-t-2 border-neutral-300 bg-neutral-50">
                <td className="p-4 text-neutral-900">Total</td>
                <td className="p-4 text-right text-neutral-900">${totalRevenue.toLocaleString()}</td>
                <td className="p-4 text-right text-neutral-900">{totalBookings}</td>
                <td className="p-4 text-right text-neutral-900">${avgBookingValue}</td>
                <td className="p-4 text-right">
                  <Badge variant="outline">100%</Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detailed Transactions Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-neutral-900">Recent Transactions</h3>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>
        <div className="border border-neutral-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="text-left p-4 text-neutral-900">Transaction ID</th>
                  <th className="text-left p-4 text-neutral-900">Date</th>
                  <th className="text-left p-4 text-neutral-900">Guest</th>
                  <th className="text-left p-4 text-neutral-900">Booking ID</th>
                  <th className="text-left p-4 text-neutral-900">Room Type</th>
                  <th className="text-left p-4 text-neutral-900">Payment Method</th>
                  <th className="text-right p-4 text-neutral-900">Amount</th>
                  <th className="text-center p-4 text-neutral-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-t border-neutral-200 hover:bg-neutral-50">
                    <td className="p-4 text-neutral-900">{transaction.id}</td>
                    <td className="p-4 text-neutral-600">{transaction.date}</td>
                    <td className="p-4 text-neutral-900">{transaction.guestName}</td>
                    <td className="p-4 text-neutral-600">{transaction.bookingId}</td>
                    <td className="p-4 text-neutral-600">{transaction.roomType}</td>
                    <td className="p-4 text-neutral-600">{transaction.paymentMethod}</td>
                    <td className="p-4 text-right text-neutral-900">${transaction.amount.toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <Badge 
                        variant={transaction.status === 'Completed' ? 'default' : 'secondary'}
                        className={transaction.status === 'Completed' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100'}
                      >
                        {transaction.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-neutral-50 border-t-2 border-neutral-300">
                <tr>
                  <td colSpan={6} className="p-4 text-right text-neutral-900">Total</td>
                  <td className="p-4 text-right text-neutral-900">
                    ${transactions.reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}
