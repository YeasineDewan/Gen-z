# Contributing to GEN Z Platform

Thank you for your interest in contributing to the GEN Z Global Flagship Store platform!

## Development Setup

Please see [SETUP.md](./docs/SETUP.md) for detailed setup instructions.

## Code Style

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow the ESLint configuration in `packages/eslint-config`
- Format code with Prettier (configuration in `.prettierrc`)
- Use meaningful variable and function names
- Add JSDoc comments for public APIs

### PHP

- Follow PSR-12 coding standard
- Use Laravel Pint for code formatting: `composer pint`
- Write type-hinted code
- Use strict types: `declare(strict_types=1);`

## Git Workflow

1. **Create a branch** from `main` or `develop`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** and commit with clear messages
   ```bash
   git commit -m "feat: add product search functionality"
   ```

3. **Push your branch** and create a Pull Request

### Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example:
```
feat(frontend): add currency selector component
fix(backend): resolve payment webhook validation issue
docs: update setup instructions
```

## Testing

### Frontend Tests

Write tests for:
- Component behavior
- User interactions
- API integrations

```bash
pnpm --filter frontend test
```

### Backend Tests

Write tests for:
- API endpoints
- Business logic
- Services

```bash
cd apps/backend
php artisan test
```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features
3. **Ensure all tests pass** locally
4. **Run linting** and fix any issues
5. **Update CHANGELOG.md** (if applicable)
6. **Request review** from maintainers

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests passing
- [ ] No linter errors
- [ ] Commits follow conventional format

## Architecture Decisions

For significant architectural changes:
1. Create an ADR (Architecture Decision Record) in `docs/ARCHITECTURE-DECISION-RECORDS.md`
2. Discuss with the team
3. Get approval before implementation

## Questions?

Feel free to:
- Open an issue for bugs or feature requests
- Reach out to the development team
- Review existing code for examples

Thank you for contributing! 🚀

