# Contributing

We love contributions! Please see our [Code of Conduct](../CODE_OF_CONDUCT.md) if one exists.

## Adding a New Skill

1. Fork the repository
2. Add a new directory under `skills/` with your skill name
3. Create a `meta.json` file with the following fields:
   - `title`: The display title of the skill
   - `description`: A brief description of the skill
   - `tags`: An array of relevant tags (e.g., `["javascript", "web"]`)
   - `category`: The category (e.g., `"general"`, `"programming"`, `"design"`)
4. Optionally add an `index.md` file with detailed content
5. Commit your changes and submit a Pull Request

## Developing Locally

1. Clone your fork: `git clone https://github.com/your-username/skills.git`
2. Install dependencies: `npm install`
3. Run the build: `npm run build`
4. Preview the site: Open `dist/index.html` in your browser

## Pull Request Process

1. Ensure your changes follow the existing structure
2. Run `npm run build` to verify the build succeeds
3. Submit a Pull Request - maintainers will review and merge

## License

By contributing to this project, you agree that your contributions will be licensed under the [CC0 1.0 Universal](LICENSE) license.