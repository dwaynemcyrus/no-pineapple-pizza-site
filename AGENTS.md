# Repository Guidelines

## Project Structure & Module Organization

This repository is currently empty (no source files or folders exist yet). As you add code, keep a clear top-level layout. Suggested structure:

- `src/` for application code
- `tests/` for automated tests
- `public/` or `assets/` for static files (images, fonts, etc.)
- `docs/` for design notes or architecture references

Adjust the layout to fit the stack you introduce, and document any deviations here.

## Build, Test, and Development Commands

No build, test, or dev commands are defined yet. When tooling is added, document the primary commands with short explanations, for example:

- `npm run dev` to start a local development server
- `npm test` to run the test suite
- `npm run build` to create production artifacts

## Coding Style & Naming Conventions

No linting or formatting rules are established yet. When you introduce a language or framework, specify:

- Indentation (e.g., 2 spaces or 4 spaces)
- Naming patterns (e.g., `PascalCase` for components, `kebab-case` for files)
- Formatting/lint tools (e.g., Prettier, ESLint, black, gofmt)

## Testing Guidelines

No testing frameworks are configured yet. Once added, describe:

- Frameworks in use (e.g., Vitest, Jest, Pytest)
- Test file naming (e.g., `*.test.ts`, `test_*.py`)
- Coverage expectations, if any

## Commit & Pull Request Guidelines

There is no Git history to infer conventions. Until standards are defined:

- Use clear, imperative commit messages (e.g., "Add landing page layout")
- Keep PRs focused and include a short summary of changes
- If UI changes are made, include before/after screenshots or GIFs

## Agent Notes

If you add automation, scripts, or CI workflows, update this file with the exact commands and any required environment variables. This keeps contributors aligned as the project grows.
