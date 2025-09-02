# Contributing to Keycloak React Demo

Thank you for your interest in contributing to the Keycloak React Demo project! We welcome contributions from the community and appreciate your help in making this project better.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Community](#community)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

## 🚀 Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
3. Follow the [Development Setup](#development-setup) instructions
4. Create a new branch for your feature or bug fix
5. Make your changes and test them
6. Submit a pull request

## 💡 How to Contribute

### Types of Contributions

We welcome several types of contributions:

- **Bug Reports**: Help us identify and fix issues
- **Feature Requests**: Suggest new features or improvements
- **Code Contributions**: Submit bug fixes, new features, or improvements
- **Documentation**: Improve README, comments, or add tutorials
- **Testing**: Add or improve test coverage
- **Examples**: Create additional demo scenarios or use cases

### Areas for Contribution

- **Authentication Features**: Enhance Keycloak integration
- **UI/UX Improvements**: Better design and user experience
- **Security Enhancements**: Improve security practices
- **Performance Optimizations**: Make the app faster and more efficient
- **Docker & DevOps**: Improve containerization and deployment
- **Testing**: Add unit, integration, or e2e tests
- **Documentation**: Better guides and examples

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+ and npm 8+
- Docker and Docker Compose
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/sample-keycloak.git
   cd sample-keycloak
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start services**
   ```bash
   # Option 1: Use the setup script
   ./setup.sh
   
   # Option 2: Manual setup
   docker-compose up -d
   npm run dev
   ```

4. **Verify setup**
   - React App: http://localhost:3000
   - Keycloak: http://localhost:8080

### Project Structure

```
sample-keycloak/
├── apps/
│   └── react-app/           # React application
│       ├── src/
│       │   ├── components/  # Reusable components
│       │   ├── contexts/    # React contexts
│       │   ├── pages/       # Page components
│       │   └── utils/       # Utility functions
│       └── public/          # Static assets
├── docker/                  # Docker configurations
├── docker-compose.yml       # Service orchestration
└── README.md               # Project documentation
```

## 📝 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Provide proper type definitions
- Avoid `any` types when possible
- Use interfaces for object shapes

### React

- Use functional components with hooks
- Follow React best practices
- Use proper prop types and interfaces
- Implement proper error boundaries

### Styling

- Use TailwindCSS for styling
- Follow consistent naming conventions
- Use responsive design principles
- Maintain accessibility standards

### Code Quality

- Write self-documenting code
- Add comments for complex logic
- Follow ESLint rules
- Use meaningful variable and function names

### Example Code Style

```typescript
// Good
interface UserProps {
  user: User
  onUpdate: (user: User) => void
}

const UserProfile: React.FC<UserProps> = ({ user, onUpdate }) => {
  const { hasRole } = useAuth()
  
  if (!hasRole('admin')) {
    return <AccessDenied />
  }
  
  return (
    <div className="card p-6">
      <h2 className="text-xl font-semibold">{user.username}</h2>
      {/* Component content */}
    </div>
  )
}
```

## 📝 Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Commit Message Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning (white-space, formatting)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvements
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to build process or auxiliary tools

### Examples

```bash
feat(auth): add multi-factor authentication support
fix(ui): resolve navigation menu overflow on mobile
docs(readme): update installation instructions
style(components): format code according to prettier rules
refactor(auth): simplify token refresh logic
test(auth): add unit tests for login flow
chore(deps): update keycloak-js to version 24.0.0
```

## 🔄 Pull Request Process

### Before Submitting

1. **Test your changes**
   ```bash
   npm run lint
   npm run build
   npm run test  # if tests exist
   ```

2. **Update documentation** if needed
3. **Add or update tests** for your changes
4. **Ensure your branch is up to date** with main

### Pull Request Template

When creating a pull request, please include:

- **Description**: Clear description of what the PR does
- **Type of Change**: Bug fix, new feature, documentation, etc.
- **Testing**: How you tested your changes
- **Screenshots**: If UI changes are involved
- **Checklist**: Completed items from the PR template

### Review Process

1. All PRs require at least one review from a maintainer
2. All CI checks must pass
3. Code must follow the project's coding standards
4. Documentation must be updated if applicable
5. Tests must be added or updated if applicable

## 🐛 Issue Reporting

### Bug Reports

When reporting bugs, please include:

- **Environment**: OS, Node.js version, browser
- **Steps to reproduce**: Clear, step-by-step instructions
- **Expected behavior**: What you expected to happen
- **Actual behavior**: What actually happened
- **Screenshots**: If applicable
- **Console logs**: Any error messages

### Feature Requests

When requesting features, please include:

- **Use case**: Why this feature would be useful
- **Proposed solution**: How you think it should work
- **Alternatives**: Other solutions you've considered
- **Additional context**: Any other relevant information

### Issue Templates

Use the provided issue templates when creating new issues:

- Bug Report Template
- Feature Request Template
- Documentation Issue Template
- Security Issue Template

## 🏷️ Labels

We use labels to categorize issues and PRs:

- **Type**: `bug`, `feature`, `documentation`, `enhancement`
- **Priority**: `low`, `medium`, `high`, `critical`
- **Status**: `needs-review`, `in-progress`, `blocked`
- **Area**: `auth`, `ui`, `docker`, `docs`, `security`

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- UserProfile.test.tsx
```

### Writing Tests

- Write tests for new features and bug fixes
- Use React Testing Library for component tests
- Mock external dependencies appropriately
- Aim for meaningful test descriptions

## 📖 Documentation

### Types of Documentation

- **Code Comments**: Explain complex logic
- **README Updates**: Keep setup instructions current
- **API Documentation**: Document component props and functions
- **Tutorials**: Step-by-step guides for common tasks

### Documentation Standards

- Use clear, concise language
- Include code examples
- Keep documentation up to date with code changes
- Use proper markdown formatting

## 🌟 Recognition

Contributors will be recognized in:

- README.md contributors section
- Release notes for significant contributions
- GitHub contributors page

## 💬 Community

### Getting Help

- **GitHub Discussions**: Ask questions and share ideas
- **Issues**: Report bugs and request features
- **Pull Requests**: Contribute code and documentation

### Communication Guidelines

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the code of conduct

## 📚 Resources

### Learning Resources

- [Keycloak Documentation](https://www.keycloak.org/documentation)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com/)

### Tools and Setup

- [VS Code](https://code.visualstudio.com/) with recommended extensions
- [GitHub CLI](https://cli.github.com/) for easier workflow
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## 🙏 Thank You

Thank you for contributing to the Keycloak React Demo project! Your contributions help make authentication and authorization more accessible to developers worldwide.

---

**Questions?** Feel free to reach out by creating an issue or starting a discussion. We're here to help! 🚀
