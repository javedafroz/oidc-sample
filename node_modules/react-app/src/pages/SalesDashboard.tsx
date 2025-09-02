import React, { useState } from 'react'
import { TrendingUp, DollarSign, Users, Target, Calendar, BarChart3 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import RoleGuard from '@/components/RoleGuard'

const SalesDashboard: React.FC = () => {
  const { hasRole } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  const salesMetrics = [
    {
      title: 'Total Revenue',
      value: '$124,563',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      title: 'New Customers',
      value: '89',
      change: '+23.1%',
      changeType: 'positive',
      icon: Users
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '-0.8%',
      changeType: 'negative',
      icon: Target
    },
    {
      title: 'Avg Deal Size',
      value: '$1,402',
      change: '+5.4%',
      changeType: 'positive',
      icon: TrendingUp
    }
  ]

  const recentDeals = [
    { customer: 'Acme Corp', amount: '$15,000', status: 'closed-won', date: '2024-01-15' },
    { customer: 'Tech Solutions Inc', amount: '$8,500', status: 'proposal', date: '2024-01-14' },
    { customer: 'Global Industries', amount: '$22,000', status: 'negotiation', date: '2024-01-13' },
    { customer: 'StartupXYZ', amount: '$3,200', status: 'closed-won', date: '2024-01-12' },
    { customer: 'Enterprise Ltd', amount: '$45,000', status: 'discovery', date: '2024-01-11' },
  ]

  const topPerformers = [
    { name: 'Sarah Johnson', deals: 12, revenue: '$45,000' },
    { name: 'Mike Chen', deals: 8, revenue: '$32,000' },
    { name: 'Lisa Rodriguez', deals: 10, revenue: '$28,000' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'closed-won': return 'bg-green-100 text-green-800'
      case 'proposal': return 'bg-blue-100 text-blue-800'
      case 'negotiation': return 'bg-yellow-100 text-yellow-800'
      case 'discovery': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Track your sales performance and manage your pipeline
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sales Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {salesMetrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.title} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className={`text-sm ${
                    metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change} from last {selectedPeriod}
                  </p>
                </div>
                <div className="p-3 bg-primary-100 rounded-lg">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Deals */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Deals</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentDeals.map((deal, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{deal.customer}</p>
                  <p className="text-sm text-gray-600">{deal.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{deal.amount}</p>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(deal.status)}`}>
                    {deal.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <RoleGuard 
          requiredRoles={['admin', 'sales']} 
          fallback={
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
              <p className="text-gray-600">Access restricted. Contact your administrator for permissions.</p>
            </div>
          }
        >
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Top Performers</h3>
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-primary-600 font-semibold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{performer.name}</p>
                      <p className="text-sm text-gray-600">{performer.deals} deals</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{performer.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RoleGuard>
      </div>

      {/* Sales Pipeline Chart Placeholder */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Sales Pipeline</h3>
          <BarChart3 className="w-5 h-5 text-gray-400" />
        </div>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Sales pipeline chart would be displayed here</p>
            <p className="text-sm text-gray-500">Integration with charting library needed</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="card hover:shadow-md transition-shadow text-left">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg mr-3">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Add New Deal</p>
                <p className="text-sm text-gray-600">Create a new opportunity</p>
              </div>
            </div>
          </button>
          <button className="card hover:shadow-md transition-shadow text-left">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">Manage Contacts</p>
                <p className="text-sm text-gray-600">Update customer information</p>
              </div>
            </div>
          </button>
          <button className="card hover:shadow-md transition-shadow text-left">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg mr-3">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Schedule Meeting</p>
                <p className="text-sm text-gray-600">Book a call with prospects</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default SalesDashboard
