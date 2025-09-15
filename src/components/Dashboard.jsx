import { useState, useEffect } from 'react'
import { 
  ArrowLeft, 
  Plus, 
  Upload, 
  Calendar,
  DollarSign,
  Clock,
  AlertTriangle,
  TrendingUp,
  User,
  ChevronDown,
  Bell,
  Crown
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area,
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ComposedChart,
  Legend
} from 'recharts'

// Dummy data for the chart - matching the design
const chartData = [
  { month: 'Jan', income: 3500, momGrowth: 25, expenses: 1200, profit: 2300 },
  { month: 'Feb', income: 4500, momGrowth: 75, expenses: 1500, profit: 3000 },
  { month: 'Mar', income: 4000, momGrowth: 50, expenses: 1300, profit: 2700 },
  { month: 'Apr', income: 2500, momGrowth: -50, expenses: 1100, profit: 1400 },
  { month: 'May', income: 4000, momGrowth: 25, expenses: 1400, profit: 2600 },
  { month: 'Jun', income: 3000, momGrowth: -100, expenses: 1000, profit: 2000 },
]

// Pie chart data for revenue sources
const pieData = [
  { name: 'Web Development', value: 45, color: '#6366F1' }, // indigo-500
  { name: 'Consulting', value: 25, color: '#14B8A6' }, // teal-500
  { name: 'Design Services', value: 20, color: '#A78BFA' }, // violet-400/500
  { name: 'Other', value: 10, color: '#22D3EE' }, // cyan-400
]

// Dummy data for invoices - matching the design
const invoices = [
  { id: 1, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Disputed' },
  { id: 2, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Paid' },
  { id: 3, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Paid' },
  { id: 4, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Partially Paid' },
  { id: 5, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Paid' },
  { id: 6, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Overdue' },
  { id: 7, client: 'Client Name', amount: 125000, dueDate: '2024-06-15', status: 'Awaited' },
]

const statusColors = {
  'Paid': 'bg-green-100 text-green-800 border-green-200',
  'Unpaid': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Overdue': 'bg-red-100 text-red-800 border-red-200',
  'Partially Paid': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Awaited': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Draft': 'bg-gray-100 text-gray-800 border-gray-200',
  'Disputed': 'bg-red-100 text-red-800 border-red-200',
}

function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('3 Months')
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [chartType, setChartType] = useState('combo')
  const [chartDataKey, setChartDataKey] = useState('income')

  useEffect(() => {
    document.title = 'Sparkonomy'
  }, [])

  const stats = {
    totalEarnings: 125000,
    paymentAwaited: 25000,
    paymentOverdue: 25000,
  }

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    }

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} />
            <Bar dataKey={chartDataKey} fill="#6366F1" radius={[4, 4, 0, 0]} />
          </BarChart>
        )
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} />
            <Line type="monotone" dataKey={chartDataKey} stroke="#14B8A6" strokeWidth={3} dot={{ fill: '#14B8A6', strokeWidth: 2, r: 4 }} />
          </LineChart>
        )
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} />
            <Area type="monotone" dataKey={chartDataKey} stroke="#818CF8" fill="#818CF8" fillOpacity={0.3} />
          </AreaChart>
        )
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )
      case 'combo':
      default:
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis yAxisId="left" stroke="#64748b" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} />
            <Bar yAxisId="left" dataKey="income" fill="#6366F1" radius={[4, 4, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="momGrowth" stroke="#14B8A6" strokeWidth={3} dot={{ fill: '#14B8A6', strokeWidth: 2, r: 4 }} />
          </ComposedChart>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-slate-200 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="p-3 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="text-slate-600 font-medium text-lg">Back</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-slate-600" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8 relative z-10">
        {/* Create New Invoice Section */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Create New Invoice</h2>
                <p className="text-slate-600 text-lg">Start by creating and sending new invoice</p>
              </div>
            </div>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md flex items-center space-x-2">
              <Upload className="h-5 w-5" />
              <span>Upload Invoice</span>
            </button>
          </div>
        </section>

        {/* Time Period Filter */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Time Period</h3>
              <div className="text-slate-500 text-sm">dd:mm:yyyy - dd:mm:yyyy</div>
            </div>
            <div className="flex items-center space-x-2 text-slate-600">
              <Calendar className="h-5 w-5" />
              <span className="font-medium">Filter</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { name: '1 Month', premium: false },
              { name: '3 Months', premium: false },
              { name: '1 Year', premium: true },
              { name: 'Custom', premium: false }
            ].map((period) => (
              <button
                key={period.name}
                onClick={() => {
                  setSelectedPeriod(period.name)
                  if (period.name === 'Custom') setShowDatePicker(!showDatePicker)
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  selectedPeriod === period.name
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {period.premium && <Crown className="h-4 w-4" />}
                <span>{period.name}</span>
              </button>
            ))}
          </div>
          {showDatePicker && selectedPeriod === 'Custom' && (
            <div className="mt-4 flex items-center space-x-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <Calendar className="h-4 w-4 text-slate-500" />
              <input
                type="date"
                className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
              />
              <span className="text-slate-500">to</span>
              <input
                type="date"
                className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
              />
            </div>
          )}
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Total Earnings */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 font-medium text-sm mb-1">Total Earnings</p>
                <p className="text-3xl font-bold text-slate-900">₹{stats.totalEarnings.toLocaleString()}</p>
                <p className="text-green-600 text-sm font-medium mt-1">+12.5% from last month</p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-indigo-600 rounded-full h-2 w-3/4"></div>
            </div>
          </div>

          {/* Payment Awaited */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 font-medium text-sm mb-1">Payment Awaited</p>
                <p className="text-2xl font-bold text-slate-900">₹{stats.paymentAwaited.toLocaleString()}</p>
                <p className="text-amber-600 text-sm font-medium mt-1">3 pending invoices</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>
          
          {/* Payment Overdue */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-600 font-medium text-sm mb-1">Payment Overdue</p>
                <p className="text-2xl font-bold text-slate-900">₹{stats.paymentOverdue.toLocaleString()}</p>
                <p className="text-red-600 text-sm font-medium mt-1">2 overdue invoices</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
        </section>

        {/* Income Trend Chart */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 space-y-4 lg:space-y-0">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Analytics Dashboard</h3>
              <p className="text-slate-600">Visualize your business data with interactive charts</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Chart Type Selector */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-slate-700">Chart Type:</label>
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                >
                  <option value="combo">Combo</option>
                  <option value="bar">Bar Chart</option>
                  <option value="line">Line Chart</option>
                  <option value="area">Area Chart</option>
                  <option value="pie">Pie Chart</option>
                </select>
              </div>
              
              {/* Data Key Selector (for non-pie charts) */}
              {chartType !== 'pie' && (
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium text-slate-700">Data:</label>
                  <select
                    value={chartDataKey}
                    onChange={(e) => setChartDataKey(e.target.value)}
                    className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                  >
                    <option value="income">Income</option>
                    <option value="expenses">Expenses</option>
                    <option value="profit">Profit</option>
                    <option value="momGrowth">Growth %</option>
                  </select>
                </div>
              )}
              
              <div className="flex items-center space-x-2 text-slate-600">
                <TrendingUp className="h-5 w-5" />
                <span className="font-medium">Analytics</span>
              </div>
            </div>
          </div>
          
          <div className="h-96 bg-slate-50 rounded-xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              {renderChart()}
            </ResponsiveContainer>
          </div>
          
          {chartType !== 'pie' && (
            <div className="flex justify-center mt-6">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 bg-slate-100 px-3 py-2 rounded-lg">
                  <div className="w-3 h-3 bg-indigo-600 rounded"></div>
                  <span className="text-slate-700 font-medium">{chartDataKey}</span>
                </div>
                {chartType === 'combo' && (
                  <div className="flex items-center space-x-2 bg-slate-100 px-3 py-2 rounded-lg">
                    <div className="w-3 h-0.5 bg-teal-500"></div>
                    <span className="text-slate-700 font-medium">Growth %</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Your Invoices Section */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Your Invoices</h3>
              <p className="text-slate-600">Manage and track all your invoices</p>
            </div>
            <button className="flex items-center space-x-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-200 transition-colors">
              <ChevronDown className="h-4 w-4" />
              <span>Filter</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="bg-slate-50 rounded-xl p-6 hover:bg-slate-100 transition-colors border border-slate-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 text-lg mb-1">{invoice.client}</h4>
                    <p className="text-slate-600 text-sm mb-2">₹{invoice.amount.toLocaleString()}</p>
                    <p className="text-slate-500 text-xs">Due: {new Date(invoice.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {(invoice.status === 'Overdue' || invoice.status === 'Awaited') && (
                      <Bell className="h-4 w-4 text-amber-500" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`inline-flex px-3 py-1 rounded-lg text-sm font-medium border ${statusColors[invoice.status]}`}>
                    {invoice.status}
                  </span>
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                    View →
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-6">
            <div className="bg-slate-200 rounded-full px-4 py-2">
              <span className="text-sm font-medium text-slate-700">1/1</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-4">Sparkonomy</h4>
            <p className="text-slate-400 italic text-lg">sparking the creator economy</p>
            <div className="mt-8 flex justify-center space-x-4">
              <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
              <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Dashboard
