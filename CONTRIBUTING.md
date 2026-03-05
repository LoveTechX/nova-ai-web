# Contributing to Nova AI

Thank you for your interest in contributing to Nova AI! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork the repository
2. Clone your fork
3. Run the setup script:
   ```bash
   # Windows
   .\setup.ps1
   
   # Linux/Mac
   bash setup.sh
   ```
4. Create a new branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Code Style

### Backend (JavaScript/Node.js)
- Use ES6+ features
- Use async/await for asynchronous operations
- Follow RESTful API conventions
- Add JSDoc comments for functions
- Use meaningful variable names

### Frontend (React)
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components small and focused
- Add PropTypes or TypeScript types

## Commit Messages

Follow conventional commits format:
```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Example:
```
feat(chat): add message streaming support

Implement server-sent events for real-time message streaming
from AI providers. This improves user experience by showing
responses as they are generated.

Closes #123
```

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update the README.md if needed
5. Submit PR with clear description

## Testing

Before submitting:
- Test backend endpoints with tools like Postman
- Test frontend UI in different browsers
- Test responsive design on mobile
- Check console for errors

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Questions about the codebase
- Suggestions for improvements

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the project
- Show empathy towards other contributors

Thank you for contributing! 🎉
