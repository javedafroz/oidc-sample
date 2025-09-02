import React, { useState } from 'react'
import { Shield, Users, Settings, Activity, AlertTriangle, CheckCircle } from 'lucide-react'

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const systemStats = [
    { label: 'Active Users', value: '1,234', status: 'good' },
    { label: 'System Load', value: '23%', status: 'good' },
    { label: 'Memory Usage', value: '67%', status: 'warning' },
    { label: 'Disk Space', value: '45%', status: 'good' },
  ]

  const recentActivities = [
    { action: 'User john.doe logged in', time: '2 minutes ago', type: 'info' },
    { action: 'Failed login attempt for admin', time: '5 minutes ago', type: 'warning' },
    { action: 'New user registered: jane.smith', time: '10 minutes ago', type: 'success' },
    { action: 'System backup completed', time: '1 hour ago', type: 'success' },
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Shield },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'settings', label: 'System Settings', icon: Settings },
    { id: 'logs', label: 'Activity Logs', icon: Activity },
  ]

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <p className="mt-2 text-gray-600">
          System administration and management console
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* System Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemStats.map((stat) => (
              <div key={stat.label} className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-2 rounded-full ${
                    stat.status === 'good' ? 'bg-green-100' :
                    stat.status === 'warning' ? 'bg-yellow-100' : 'bg-red-100'
                  }`}>
                    {stat.status === 'good' ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-yellow-600" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      activity.type === 'success' ? 'bg-green-400' :
                      activity.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                    }`} />
                    <span className="text-sm text-gray-900">{activity.action}</span>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">User Management</h3>
          <p className="text-gray-600 mb-4">
            Manage user accounts, roles, and permissions. This would typically integrate with Keycloak's Admin API.
          </p>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 border rounded-lg">
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-sm text-gray-600">john.doe@example.com</p>
                <div className="flex space-x-2 mt-1">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">sales</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm">Edit</button>
                <button className="btn-outline text-sm text-red-600 hover:bg-red-50">Disable</button>
              </div>
            </div>
            <div className="flex justify-between items-center p-4 border rounded-lg">
              <div>
                <p className="font-medium">Jane Smith</p>
                <p className="text-sm text-gray-600">jane.smith@example.com</p>
                <div className="flex space-x-2 mt-1">
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">hr</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="btn-secondary text-sm">Edit</button>
                <button className="btn-outline text-sm text-red-600 hover:bg-red-50">Disable</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">System Settings</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                defaultValue="30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password Policy
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>Standard (8+ characters)</option>
                <option>Strong (12+ characters, mixed case, numbers, symbols)</option>
                <option>Enterprise (16+ characters, all requirements)</option>
              </select>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="mfa-required"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="mfa-required" className="ml-2 block text-sm text-gray-900">
                Require Multi-Factor Authentication
              </label>
            </div>
            <button className="btn-primary">Save Settings</button>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Activity Logs</h3>
          <div className="space-y-2">
            {recentActivities.concat([
              { action: 'Admin settings updated', time: '2 hours ago', type: 'info' },
              { action: 'Database backup started', time: '3 hours ago', type: 'info' },
              { action: 'User role updated: sales -> admin', time: '4 hours ago', type: 'warning' },
            ]).map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 px-4 hover:bg-gray-50 rounded">
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-3 ${
                    activity.type === 'success' ? 'bg-green-400' :
                    activity.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                  }`} />
                  <span className="text-sm text-gray-900">{activity.action}</span>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel
