import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Home, 
  Users, 
  TrendingUp, 
  UserCheck, 
  Settings, 
  LogOut,
  Shield
} from 'lucide-react'
import RoleGuard from './RoleGuard'

const Navigation: React.FC = () => {
  const { user, logout, hasRole } = useAuth()
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home, roles: [] },
    { path: '/admin', label: 'Admin Panel', icon: Shield, roles: ['admin'] },
    { path: '/users', label: 'User Management', icon: Users, roles: ['admin'] },
    { path: '/sales', label: 'Sales Dashboard', icon: TrendingUp, roles: ['admin', 'sales'] },
    { path: '/hr', label: 'HR Dashboard', icon: UserCheck, roles: ['admin', 'hr'] },
    { path: '/settings', label: 'Settings', icon: Settings, roles: [] },
  ]

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Keycloak Demo
              </h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon
                const shouldShow = item.roles.length === 0 || item.roles.some(role => hasRole(role))
                
                if (!shouldShow) return null
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`${
                      isActive(item.path)
                        ? 'border-primary-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              Welcome, <span className="font-medium">{user?.firstName || user?.username}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              {user?.roles.map((role) => (
                <span
                  key={role}
                  className="px-2 py-1 bg-primary-100 text-primary-800 rounded-full"
                >
                  {role}
                </span>
              ))}
            </div>
            <button
              onClick={logout}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
