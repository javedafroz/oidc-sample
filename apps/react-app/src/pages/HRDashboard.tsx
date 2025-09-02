import React, { useState } from 'react'
import { UserCheck, Users, Calendar, FileText, Clock, Award } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import RoleGuard from '@/components/RoleGuard'

const HRDashboard: React.FC = () => {
  const { hasRole } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')

  const hrMetrics = [
    {
      title: 'Total Employees',
      value: '247',
      change: '+5',
      changeType: 'positive',
      icon: Users
    },
    {
      title: 'New Hires (This Month)',
      value: '8',
      change: '+2',
      changeType: 'positive',
      icon: UserCheck
    },
    {
      title: 'Pending Leave Requests',
      value: '12',
      change: '-3',
      changeType: 'positive',
      icon: Calendar
    },
    {
      title: 'Employee Satisfaction',
      value: '4.2/5',
      change: '+0.1',
      changeType: 'positive',
      icon: Award
    }
  ]

  const pendingTasks = [
    { task: 'Review John Doe\'s performance', priority: 'high', dueDate: '2024-01-16' },
    { task: 'Process leave request for Sarah', priority: 'medium', dueDate: '2024-01-17' },
    { task: 'Update employee handbook', priority: 'low', dueDate: '2024-01-20' },
    { task: 'Schedule team building event', priority: 'medium', dueDate: '2024-01-22' },
  ]

  const recentActivities = [
    { activity: 'New employee onboarding completed', employee: 'Mike Johnson', time: '2 hours ago' },
    { activity: 'Leave request approved', employee: 'Lisa Chen', time: '4 hours ago' },
    { activity: 'Performance review submitted', employee: 'David Wilson', time: '1 day ago' },
    { activity: 'Training session completed', employee: 'Anna Garcia', time: '2 days ago' },
  ]

  const upcomingEvents = [
    { event: 'Monthly All-Hands Meeting', date: '2024-01-18', time: '10:00 AM' },
    { event: 'New Employee Orientation', date: '2024-01-19', time: '9:00 AM' },
    { event: 'HR Policy Review Meeting', date: '2024-01-22', time: '2:00 PM' },
    { event: 'Team Building Workshop', date: '2024-01-25', time: '1:00 PM' },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'employees', label: 'Employees' },
    { id: 'policies', label: 'Policies' },
    { id: 'reports', label: 'Reports' },
  ]

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">HR Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Manage employees, policies, and HR processes
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* HR Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hrMetrics.map((metric) => {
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
                        {metric.change} this month
                      </p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Icon className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pending Tasks */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Pending Tasks</h3>
              <div className="space-y-3">
                {pendingTasks.map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{task.task}</p>
                      <p className="text-sm text-gray-600">Due: {task.dueDate}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.activity}</p>
                      <p className="text-xs text-gray-600">{activity.employee} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
                  <div className="p-2 bg-purple-100 rounded-lg mr-3">
                    <Calendar className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{event.event}</p>
                    <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Employees Tab */}
      {activeTab === 'employees' && (
        <RoleGuard 
          requiredRoles={['admin', 'hr']}
          fallback={
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Employee Management</h3>
              <p className="text-gray-600">Access restricted. HR permissions required.</p>
            </div>
          }
        >
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Employee Management</h3>
              <button className="btn-primary">Add New Employee</button>
            </div>
            <div className="space-y-4">
              {[
                { name: 'John Doe', position: 'Software Engineer', department: 'Engineering', status: 'Active' },
                { name: 'Sarah Johnson', position: 'Sales Manager', department: 'Sales', status: 'Active' },
                { name: 'Mike Chen', position: 'HR Specialist', department: 'Human Resources', status: 'Active' },
                { name: 'Lisa Rodriguez', position: 'Marketing Lead', department: 'Marketing', status: 'On Leave' },
              ].map((employee, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-sm text-gray-600">{employee.position} • {employee.department}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      employee.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {employee.status}
                    </span>
                    <button className="btn-secondary text-sm">View Profile</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RoleGuard>
      )}

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-6">HR Policies & Documents</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Employee Handbook', updated: '2024-01-10', type: 'PDF' },
              { title: 'Code of Conduct', updated: '2024-01-05', type: 'PDF' },
              { title: 'Leave Policy', updated: '2023-12-20', type: 'PDF' },
              { title: 'Remote Work Guidelines', updated: '2024-01-08', type: 'PDF' },
              { title: 'Performance Review Process', updated: '2023-12-15', type: 'PDF' },
              { title: 'Benefits Overview', updated: '2024-01-12', type: 'PDF' },
            ].map((document, index) => (
              <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <FileText className="w-8 h-8 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{document.title}</p>
                      <p className="text-sm text-gray-600">Updated: {document.updated}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {document.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Generate Reports</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left">
                <Clock className="w-8 h-8 text-blue-500 mb-2" />
                <p className="font-medium">Attendance Report</p>
                <p className="text-sm text-gray-600">Employee attendance and time tracking</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left">
                <Users className="w-8 h-8 text-green-500 mb-2" />
                <p className="font-medium">Headcount Report</p>
                <p className="text-sm text-gray-600">Department-wise employee count</p>
              </button>
              <button className="p-4 border rounded-lg hover:bg-gray-50 text-left">
                <Award className="w-8 h-8 text-purple-500 mb-2" />
                <p className="font-medium">Performance Report</p>
                <p className="text-sm text-gray-600">Employee performance metrics</p>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HRDashboard
