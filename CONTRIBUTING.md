# Contributing to Wedding Photography Selection Platform

Thank you for considering contributing to this project! 🎉

## Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if possible**
- **Include your environment details** (OS, browser, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how it would be used**

### Pull Requests

1. **Fork the repository**
2. **Create a branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Test your changes**
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to your branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

## Development Setup

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Google Cloud account

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/wedding-photo-platform.git
cd wedding-photo-platform

# Run setup
./setup.sh

# Configure environment variables
# Edit backend/.env and frontend/.env.local

# Setup database
cd backend
npx prisma migrate dev
npm run prisma:seed

# Start development
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## Coding Standards

### TypeScript

- Use TypeScript strict mode
- Define proper types for all functions and variables
- Avoid `any` type unless absolutely necessary
- Use interfaces for object types
- Use type aliases for unions and primitives

### React/Next.js

- Use functional components with hooks
- Follow the Next.js 14 App Router conventions
- Use `'use client'` directive for interactive components
- Keep components small and focused
- Use custom hooks for reusable logic

### Code Style

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

async function getUser(id: string): Promise<User> {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw new Error('User not found');
  }
  return user;
}

// ❌ Bad
async function getUser(id: any) {
  const user = await prisma.user.findUnique({ where: { id } });
  return user;
}
```

### File Naming

- React components: `PascalCase.tsx` (e.g., `PhotoViewer.tsx`)
- Utilities: `camelCase.ts` (e.g., `utils.ts`)
- Pages: `page.tsx` (Next.js convention)
- Hooks: `useCamelCase.ts` (e.g., `useTheme.ts`)

### Component Structure

```typescript
'use client';

import { useState } from 'react';
import { ComponentProps } from '@/types';

// Props interface
interface MyComponentProps {
  title: string;
  onSave: (data: string) => void;
}

// Component
export default function MyComponent({ title, onSave }: MyComponentProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    onSave(value);
  };

  return (
    <div>
      <h1>{title}</h1>
      {/* Component JSX */}
    </div>
  );
}
```

### Backend Structure

```typescript
// Controller
export const getPhotos = async (req: Request, res: Response) => {
  try {
    const photos = await prisma.photo.findMany();
    res.json(photos);
  } catch (error) {
    throw error;
  }
};

// Service
export class PhotoService {
  async analyzePhoto(photoId: string): Promise<AIAnalysis> {
    // Service logic
  }
}

// Route
router.get('/photos', authenticateAdmin, getPhotos);
```

## Testing Guidelines

### Unit Tests

```typescript
// Example test (to be implemented)
describe('PhotoService', () => {
  it('should analyze photo quality', async () => {
    const result = await photoService.analyzePhoto('photo-id');
    expect(result.qualityScore).toBeGreaterThan(0);
  });
});
```

### Integration Tests

- Test API endpoints
- Test database operations
- Test authentication flows

### E2E Tests

- Test complete user flows
- Test admin workflows
- Test photo selection process

## Git Commit Messages

Use conventional commits:

```
feat: add photo batch download
fix: resolve face detection issue
docs: update API documentation
style: format code with prettier
refactor: restructure AI service
test: add unit tests for quality scoring
chore: update dependencies
```

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Ensure all tests pass**
4. **Update CHANGELOG.md**
5. **Follow the PR template**

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
- [ ] Added tests that prove fix/feature works
```

## Project Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed architecture.

## API Changes

If your PR includes API changes:

1. Update [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
2. Update types in `backend/src/types/index.ts`
3. Update frontend types in `frontend/src/types/index.ts`
4. Update API client in `frontend/src/lib/api.ts`

## Database Changes

If your PR includes database changes:

1. Create a new Prisma migration
2. Update seed script if needed
3. Document the changes
4. Test migration up and down

```bash
npx prisma migrate dev --name descriptive_name
```

## AI Feature Development

When adding new AI features:

1. Consider API costs
2. Implement caching
3. Add error handling
4. Test with various image types
5. Document confidence thresholds

## Performance Considerations

- Use lazy loading for images
- Implement pagination for large datasets
- Cache expensive operations
- Optimize database queries
- Use indexes appropriately

## Security Considerations

- Never commit secrets
- Use environment variables
- Validate all inputs
- Sanitize user data
- Implement rate limiting
- Use parameterized queries

## Documentation

When adding features:

- Update README.md if needed
- Add inline code comments
- Update API documentation
- Add to FEATURES.md
- Update CHANGELOG.md

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create release branch
4. Run full test suite
5. Create GitHub release
6. Deploy to staging
7. Test staging
8. Deploy to production

## Questions?

Feel free to:
- Open an issue for questions
- Join our community discussions
- Contact the maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing! 🙏
