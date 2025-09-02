import React from 'react'
import { useAuth } from '@/contexts/AuthContext'

interface RoleGuardProps {
  children: React.ReactNode
  requiredRoles: string[]
  requireAny?: boolean
  fallback?: React.ReactNode
}

const RoleGuard: React.FC<RoleGuardProps> = ({ 
  children, 
  requiredRoles, 
  requireAny = false,
  fallback = null 
}) => {
  const { hasRole, hasAnyRole } = useAuth()

  const hasPermission = requireAny 
    ? hasAnyRole(requiredRoles)
    : requiredRoles.every(role => hasRole(role))

  if (!hasPermission) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

export default RoleGuard
