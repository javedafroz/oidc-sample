import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Users, TrendingUp, UserCheck, Shield, BarChart3, FileText } from 'lucide-react'
import RoleGuard from '@/components/RoleGuard'

const Dashboard: React.FC = () => {
  const { user, hasRole } = useAuth()

  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      icon: Users,
      color: 'bg-blue-500',
      roles: ['admin']
    },
    {
      title: 'Sales This Month',
      value: '$45,678',
      icon: TrendingUp,
      color: 'bg-green-500',
      roles: ['admin', 'sales']
    },
    {
      title: 'Active Employees',
      value: '567',
      icon: UserCheck,
      color: 'bg-purple-500',
      roles: ['admin', 'hr']
    },
    {
      title: 'System Health',
      value: '99.9%',
      icon: Shield,
      color: 'bg-red-500',
      roles: ['admin']
    }
  ]

  const quickActions = [
    {
      title: 'View Reports',
      description: 'Access detailed analytics and reports',
      icon: BarChart3,
      roles: ['admin', 'sales', 'hr']
    },
    {
      title: 'Manage Users',
      description: 'Add, edit, or remove user accounts',
      icon: Users,
      roles: ['admin']
    },
    {
      title: 'HR Documents',
      description: 'Access employee documents and policies',
      icon: FileText,
      roles: ['admin', 'hr']
    }
  ]

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome back, {user?.firstName || user?.username}! Here's what's happening today.
        </p>
      </div>

      {/* User Info Card */}
      <div className="mb-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Username</p>
              <p className="font-medium">{user?.username}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Full Name</p>
              <p className="font-medium">{user?.firstName} {user?.lastName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Roles</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {user?.roles.map((role) => (
                  <span
                    key={role}
                    className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          const shouldShow = stat.roles.some(role => hasRole(role))
          
          if (!shouldShow) return null
          
          return (
            <div key={stat.title} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color} text-white mr-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon
            const shouldShow = action.roles.some(role => hasRole(role))
            
            if (!shouldShow) return null
            
            return (
              <div key={action.title} className="card hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start">
                  <div className="p-2 bg-primary-100 rounded-lg mr-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Role-specific content */}
      <div className="space-y-6">
        <RoleGuard requiredRoles={['admin']}>
          <div className="card bg-red-50 border-red-200">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Admin Access</h3>
            <p className="text-red-700">
              You have administrative privileges. You can access all system features and manage users.
            </p>
          </div>
        </RoleGuard>

        <RoleGuard requiredRoles={['sales']}>
          <div className="card bg-green-50 border-green-200">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Sales Dashboard</h3>
            <p className="text-green-700">
              Access your sales metrics, leads, and performance data in the Sales section.
            </p>
          </div>
        </RoleGuard>

        <RoleGuard requiredRoles={['hr']}>
          <div className="card bg-purple-50 border-purple-200">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">HR Management</h3>
            <p className="text-purple-700">
              Manage employee records, policies, and HR processes in the HR section.
            </p>
          </div>
        </RoleGuard>
      </div>
    </div>
  )
}

export default Dashboard
