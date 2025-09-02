import Keycloak from 'keycloak-js'

export interface User {
  id: string
  username: string
  email: string
  firstName?: string
  lastName?: string
  roles: string[]
}

export interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  user: User | null
  keycloak: Keycloak | null
  login: () => Promise<void>
  logout: () => Promise<void>
  hasRole: (role: string) => boolean
  hasAnyRole: (roles: string[]) => boolean
  token: string | null
}

export type UserRole = 'admin' | 'sales' | 'hr'

export interface RolePermissions {
  canViewUsers: boolean
  canManageUsers: boolean
  canViewSales: boolean
  canManageSales: boolean
  canViewHR: boolean
  canManageHR: boolean
  canViewReports: boolean
  canManageSystem: boolean
}
