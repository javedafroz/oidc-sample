# Keycloak React Demo

A comprehensive demonstration of React application integration with Keycloak, showcasing client authentication, OpenID Connect (OIDC), and Role-Based Access Control (RBAC).

## 🚀 Features

- **Enterprise Authentication**: Secure authentication using Keycloak
- **OIDC Compliance**: Full OpenID Connect implementation
- **Role-Based Access Control**: Three distinct roles (Admin, Sales, HR)
- **Modern Tech Stack**: React 18, TypeScript, Vite, TailwindCSS
- **Monorepo Structure**: Organized workspace with proper dependency management
- **Docker Support**: Complete containerization with Docker Compose
- **Production Ready**: Best practices for security and performance

## 📋 Prerequisites

- Node.js 18+ and npm 8+
- Docker and Docker Compose
- Git

## 🏗️ Project Structure

```
sample-keycloak/
├── apps/
│   └── react-app/                 # React application
│       ├── src/
│       │   ├── components/        # Reusable components
│       │   ├── contexts/          # React contexts (Auth)
│       │   ├── hooks/             # Custom hooks
│       │   ├── pages/             # Page components
│       │   ├── types/             # TypeScript types
│       │   └── utils/             # Utility functions
│       ├── public/                # Static assets
│       └── Dockerfile             # Container configuration
├── docker/
│   └── keycloak/                  # Keycloak configuration
│       └── realm-import.json      # Realm and user setup
├── docker-compose.yml             # Multi-service orchestration
└── package.json                   # Workspace configuration
```

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd sample-keycloak
npm install
```

### 2. Start Keycloak

```bash
# Start only Keycloak and PostgreSQL
npm run start:keycloak

# Or start the full stack (including React app)
npm run start:all
```

### 3. Start React Development Server

```bash
# In a separate terminal
npm run dev
```

### 4. Access the Applications

- **React App**: http://localhost:3000
- **Keycloak Admin**: http://localhost:8080/admin
  - Username: `admin`
  - Password: `admin`

## 👥 Demo Users

The system comes pre-configured with demo users for testing different roles:

| Username | Password | Role | Access |
|----------|----------|------|--------|
| `admin` | `admin123` | Admin | Full system access |
| `sales` | `sales123` | Sales | Sales dashboard and reports |
| `hr` | `hr123` | HR | HR dashboard and employee management |
| `john.doe` | `password123` | Sales | Sales team member |
| `jane.smith` | `password123` | HR | HR team member |

## 🔐 Authentication Flow

### 1. OIDC Integration

```typescript
// Keycloak configuration
const keycloakConfig = {
  url: 'http://localhost:8080/',
  realm: 'demo-realm',
  clientId: 'react-demo-client',
}

// Initialize with OIDC
const authenticated = await keycloak.init({
  onLoad: 'check-sso',
  silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
  checkLoginIframe: false,
})
```

### 2. Token Management

- Automatic token refresh every 60 seconds
- Silent SSO check for seamless experience
- Secure token storage and validation

### 3. Role-Based Access

```typescript
// Role checking utilities
const hasRole = (role: string): boolean => {
  return user?.roles.includes(role) || false
}

const hasAnyRole = (roles: string[]): boolean => {
  return roles.some(role => hasRole(role))
}
```

## 🛡️ Security Features

### Role-Based Access Control (RBAC)

#### Admin Role
- Full system access
- User management
- System administration
- All dashboard views

#### Sales Role
- Sales dashboard
- Customer management
- Sales reports
- Limited user access

#### HR Role
- HR dashboard
- Employee management
- HR policies and documents
- Performance reviews

### Protected Routes

```typescript
<ProtectedRoute requiredRoles={['admin']}>
  <AdminPanel />
</ProtectedRoute>

<ProtectedRoute requiredRoles={['admin', 'sales']} requireAny={true}>
  <SalesDashboard />
</ProtectedRoute>
```

### Component-Level Security

```typescript
<RoleGuard requiredRoles={['admin']} fallback={<AccessDenied />}>
  <AdminFeature />
</RoleGuard>
```

## 🔧 Configuration

### Environment Variables

Create `.env` files as needed:

```bash
# React App (.env)
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=demo-realm
VITE_KEYCLOAK_CLIENT_ID=react-demo-client
```

### Keycloak Realm Configuration

The realm is automatically imported with:
- Pre-configured client settings
- OIDC protocol mappers
- Role definitions
- Demo users and groups

## 🐳 Docker Deployment

### Development

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production

```bash
# Build and start with production profile
docker-compose --profile full-stack up -d
```

## 🧪 Testing Different Scenarios

### 1. Admin Access
- Login as `admin/admin123`
- Access all sections including User Management
- View system administration features

### 2. Role-Based Navigation
- Login as `sales/sales123`
- Notice restricted navigation options
- Attempt to access `/admin` (should redirect to unauthorized)

### 3. Cross-Role Features
- Login as `hr/hr123`
- Access HR-specific features
- View role-based dashboard content

## 🔍 Key Components

### Authentication Context

```typescript
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  
  // Authentication logic
  // ...
}
```

### Protected Route Guard

```typescript
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requiredRoles = [], 
  requireAny = false 
}) => {
  // Route protection logic
  // ...
}
```

### Role-Based Components

```typescript
const RoleGuard: React.FC<RoleGuardProps> = ({ 
  children, 
  requiredRoles, 
  fallback = null 
}) => {
  // Component-level access control
  // ...
}
```

## 📊 Architecture Decisions

### 1. Monorepo Structure
- Organized workspace for scalability
- Shared configurations and dependencies
- Easy to extend with additional apps/packages

### 2. TypeScript Integration
- Type-safe authentication flow
- Comprehensive type definitions
- Better developer experience

### 3. Modern React Patterns
- Context API for state management
- Custom hooks for reusable logic
- Functional components with hooks

### 4. Security Best Practices
- No credentials in client code
- Secure token handling
- Proper CORS configuration

## 🚀 Production Considerations

### Security Checklist
- [ ] Configure proper HTTPS
- [ ] Set up proper CORS policies
- [ ] Use environment-specific configurations
- [ ] Implement proper logging
- [ ] Set up monitoring and alerting

### Performance Optimizations
- [ ] Implement code splitting
- [ ] Add service worker for caching
- [ ] Optimize bundle size
- [ ] Configure CDN for static assets

### Deployment
- [ ] Use production Keycloak setup
- [ ] Configure load balancing
- [ ] Set up database backups
- [ ] Implement CI/CD pipeline

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev              # Start React dev server
npm run build           # Build for production
npm run preview         # Preview production build

# Docker
npm run start:keycloak  # Start Keycloak only
npm run start:all       # Start all services
npm run stop           # Stop all services

# Maintenance
npm run clean          # Clean all workspaces
npm run lint           # Lint code
npm run lint:fix       # Fix lint issues
```

### Adding New Roles

1. Update Keycloak realm configuration
2. Add role to TypeScript types
3. Update navigation and route guards
4. Create role-specific components

### Extending Features

1. Add new pages in `src/pages/`
2. Create reusable components in `src/components/`
3. Update routing in `App.tsx`
4. Add proper role guards and permissions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

**Keycloak not starting**
- Check if port 8080 is available
- Verify Docker is running
- Check logs: `docker-compose logs keycloak`

**Authentication not working**
- Verify Keycloak is accessible at http://localhost:8080
- Check realm import was successful
- Verify client configuration

**CORS issues**
- Ensure correct origins in Keycloak client settings
- Check browser developer tools for errors

### Support

For issues and questions:
1. Check the troubleshooting section
2. Review Keycloak documentation
3. Check project issues on GitHub

---

Built with ❤️ using React, TypeScript, Keycloak, and modern web technologies.
