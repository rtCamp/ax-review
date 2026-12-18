# Contributing to ax-review

Thank you for your interest in contributing to **ax-review**!

Whether you're fixing a bug, improving documentation, adding a feature, or suggesting an improvement, contributions are welcome.

This guide explains how to set up the project locally, make changes, run tests, and submit a pull request.

## Getting Started

Before contributing, make sure you have:

- [Node.js 20 or later](https://nodejs.org/)
- npm (included with Node.js) or Yarn
- Git

### Fork and Clone

1. Fork the [ax-review repository](https://github.com/rtCamp/ax-review).
2. Clone your fork:

   ```bash
   git clone https://github.com/<your-username>/ax-review.git
   cd ax-review
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Add the upstream repository:

   ```bash
   git remote add upstream https://github.com/rtCamp/ax-review.git
   ```

## Development Workflow

1. Make sure your local `main` branch is up to date:

   ```bash
   git checkout main
   git pull upstream main
   ```

2. Create a branch for your changes:

   ```bash
   git checkout -b <type>/<short-description>
   ```

   Use a descriptive branch name that reflects the change. For example:

   - `feat/add-provider`
   - `fix/diff-position-mapping`
   - `docs/update-setup-guide`

3. Make your changes and keep them focused on the issue or feature you're addressing.

4. Run the relevant checks before submitting your changes.

## Testing and Validation

Run the following commands before opening a pull request:

```bash
# Check TypeScript types
npm run typecheck

# Build the project
npm run build
```

## Code Guidelines

- Follow the existing project structure and coding patterns (see [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md) for architecture details).
- Keep changes focused and avoid unrelated modifications.
- Use clear and descriptive names for variables, functions, and classes.
- Handle errors appropriately, especially around external services and LLM provider integrations.
- Avoid introducing unnecessary dependencies.
- Do not commit API keys, credentials, tokens, or other sensitive information.
- Update relevant documentation when changing user-facing behavior, configuration, or setup instructions.

## Pull Request Guidelines

Before submitting a pull request:

- Make sure your branch is based on the latest `main`.
- Run the relevant tests, type checks, and build.
- Review your changes and remove unrelated modifications.
- Update documentation where necessary.

When opening a pull request:

- Provide a clear and descriptive title.
- Explain what the change does and why it is needed.
- Include relevant issue references, if applicable.
- Mention the tests and checks you have performed.
- Include screenshots or examples when they help explain the change.

Keep pull requests focused and reasonably sized so they are easier to review.

## Reporting Bugs and Requesting Features

If you encounter a bug or have an idea for an improvement, please check the [existing issues](https://github.com/rtCamp/ax-review/issues) before opening a new one.

When reporting a bug, include:

- A clear description of the problem.
- Steps to reproduce it.
- Expected and actual behavior.
- Relevant error messages or logs.
- Environment details, where applicable.

For feature requests, explain the problem you're trying to solve and how the proposed change would help.
