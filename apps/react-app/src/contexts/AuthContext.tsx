import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import keycloak, { initKeycloak, getUserInfo } from '@/utils/keycloak'
import type { AuthContextType, User } from '@/types/auth'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const initAuth = async () => {
      try {
        const authenticated = await initKeycloak()
        setIsAuthenticated(authenticated)
        
        if (authenticated) {
          const userInfo = getUserInfo()
          setUser(userInfo)
        }
      } catch (error) {
        console.error('Authentication initialization failed:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async () => {
    try {
      await keycloak.login()
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const logout = async () => {
    try {
      await keycloak.logout()
      setUser(null)
      setIsAuthenticated(false)
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const hasRole = (role: string): boolean => {
    return user?.roles.includes(role) || false
  }

  const hasAnyRole = (roles: string[]): boolean => {
    return roles.some(role => hasRole(role))
  }

  const value: AuthContextType = {
    isAuthenticated,
    isLoading,
    user,
    keycloak,
    login,
    logout,
    hasRole,
    hasAnyRole,
    token: keycloak.token || null,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
