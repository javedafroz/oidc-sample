import React from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Shield, Lock, Users, CheckCircle } from 'lucide-react'
import LoadingSpinner from '@/components/LoadingSpinner'

const Login: React.FC = () => {
  const { login, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner />
  }

  const features = [
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'Enterprise-grade security with Keycloak SSO'
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Different access levels for Admin, Sales, and HR roles'
    },
    {
      icon: Lock,
      title: 'OIDC Compliance',
      description: 'OpenID Connect standard implementation'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - Login Form */}
            <div className="p-8 lg:p-12">
              <div className="max-w-md mx-auto">
                <div className="text-center mb-8">
                  <div className="mx-auto h-12 w-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-primary-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Welcome Back
                  </h2>
                  <p className="mt-2 text-gray-600">
                    Sign in to access your dashboard
                  </p>
                </div>

                <div className="space-y-6">
                  <button
                    onClick={login}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                  >
                    Sign in with Keycloak
                  </button>

                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Secure authentication powered by{' '}
                      <span className="font-medium text-primary-600">Keycloak</span>
                    </p>
                  </div>
                </div>

                {/* Demo Credentials */}
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Demo Accounts:</h3>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div>
                      <span className="font-medium">Admin:</span> admin / admin123
                    </div>
                    <div>
                      <span className="font-medium">Sales:</span> sales / sales123
                    </div>
                    <div>
                      <span className="font-medium">HR:</span> hr / hr123
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Features */}
            <div className="bg-primary-600 p-8 lg:p-12 text-white">
              <div className="max-w-md">
                <h3 className="text-2xl font-bold mb-6">
                  Enterprise Authentication Demo
                </h3>
                
                <div className="space-y-6">
                  {features.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-primary-500 rounded-lg flex items-center justify-center">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium">{feature.title}</h4>
                          <p className="text-primary-100 text-sm">{feature.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-8 p-4 bg-primary-500 bg-opacity-50 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-300 mr-2" />
                    <span className="text-sm">
                      This demo showcases production-ready authentication patterns
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
