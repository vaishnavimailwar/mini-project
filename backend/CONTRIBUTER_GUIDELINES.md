## Developer Guidelines

### 1. TODO and DONE Tracking

- Add `// TODO:` and `// DONE:` comments in each file to track pending and completed tasks.
- Regularly review and update these comments as work progresses.

### 2. Directory Structure

- Organize code by feature and responsibility:
  - `controllers/` for request handlers
  - `models/` for data models
  - `routes/` for API route definitions
  - `services/` for business logic
  - `utils/` for helper functions
- Avoid deeply nested folders unless necessary.

### 3. Naming Conventions

- Use `camelCase` for variables and functions.
- Use `PascalCase` for classes.
- Use `kebab-case` for filenames and directories.
- Be consistent across the entire codebase.

### 4. API Naming

- API route names should be descriptive and avoid using "service" (e.g., `/auth/login`, not `/authService/login`).
- Start API names with the resource or action (e.g., `/doctor/register`).

### 5. Git Practices & Pull Requests

[IMPORTANT: Never commit sensitive information (such as API keys, secrets, or database credentials) to git. Always add `.env` and similar files to `.gitignore` and use environment variables for secrets.]

- Create feature branches for new work (e.g., `feature/doctor-auth`).
- Write clear, concise commit messages starting with a verb (e.g., "Add doctor authentication").
- Open pull requests with detailed descriptions of changes and link related issues.
- Review code before merging and resolve conflicts promptly.

### 6. Commit Messages

- Use meaningful commit messages:
  - Start with a verb (e.g., "Add", "Fix", "Update", "Remove").
  - Be specific about the change.
- Example: `Fix patient route validation bug`

### 7. Code Quality

- Add comments for complex logic and public methods.
- Write and maintain unit tests for critical logic.
- Use environment variables for sensitive configuration.
- Keep dependencies up-to-date and remove unused packages.

### 8. Documentation

- Update documentation (README, guidelines) when making significant changes.
- Document new APIs and major features.

### 9. Security & Performance

- Review code for security vulnerabilities and performance issues before merging.
- Avoid exposing sensitive information in code or logs.

### 10. General Best Practices

- Follow DRY (Don't Repeat Yourself) and KISS (Keep It Simple, Stupid) principles.
- Ensure code is readable and maintainable.

---

Adhering to these guidelines will help maintain code quality, consistency, and collaboration across the project.
