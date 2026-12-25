# Skills

A curated collection of skills and knowledge resources, browseable via the [live site](https://pennytir.github.io/skills/).

## Company

**Pennytir Labs** - Building tools and infrastructure for the open web.

- Website: [pen.tir](https://pen.tir)
- Contact: hello@pen.tir
- GitHub: [@pennytir](https://github.com/pennytir)

## Features

- **Skill Browser**: Browse all skills on the [GitHub Pages site](https://pennytir.github.io/skills/)
- **FlexSearch**: Full-text search powered by [FlexSearch](https://github.com/nextapps-de/flexsearch) for instant results
- **Tags**: Skills are tagged for easy categorization and discovery
- **Contributors**: Community contributions welcome

## License

This project is dedicated to the public domain under the [CC0 1.0 Universal](LICENSE) license.

- You are free to use, modify, and distribute this project for any purpose.
- Attribution is appreciated but not required.
- See the [LICENSE](LICENSE) file for more details.

## Browse Skills

Skills are organized in the `skills/` directory. Each skill has its own folder with metadata.

```text
skills/
├── skill-name-1/
│   ├── meta.json
│   └── index.md
├── skill-name-2/
│   ├── meta.json
│   └── index.md
└── ...
```

### Skill Metadata

Each skill's `meta.json` contains:

```json
{
  "title": "Skill Name",
  "description": "A brief description of the skill",
  "tags": ["tag1", "tag2"],
  "category": "general"
}
```

### Tags

Skills are tagged with relevant categories for easy browsing. View all tags via the tag cloud on the site. Common tags include:

- `programming`
- `design`
- `web`
- `api`
- `documentation`
- `general`

## Contributing

We love contributions! See [CONTRIBUTING](CONTRIBUTING.md) for details.

1. Fork the repo
2. Add a new skill or update an existing one
3. Submit a Pull Request

## Contributors

<a href="https://github.com/pennytir">
  <img src="https://avatars.githubusercontent.com/u/323570175?s=60&v=4" alt="pennytir" width="40" height="40" style="border-radius: 50%;"/>
</a>
<a href="https://github.com/pennytir">
  <img src="https://avatars.githubusercontent.com/u/323570175?s=60&v=4" alt="pennytir" width="40" height="40" style="border-radius: 50%;"/>
</a>

### Contributor Meta

- **pennytir**: [GitHub](https://github.com/pennytir) | [Blog](https://pen.tir) | Skills: Full-stack development, Cloud infrastructure

## Development

### Building Locally

```bash
npm install
npm run build
```

The built site will be in the `dist/` directory.

### Running the Search

The site uses FlexSearch for instant full-text search. The search index is automatically generated during build.

## GitHub Actions

The repository uses GitHub Actions to automatically deploy new skills to the site. Every push to `main` triggers:

1. Install dependencies
2. Build the skills index
3. Deploy to GitHub Pages

See [.github/workflows/deploy.yml](.github/workflows/deploy.yml) for details.

## Repository

- **Repo**: [github.com/pennytir/skills](https://github.com/pennytir/skills)
- **Site**: [pennytir.github.io/skills](https://pennytir.github.io/skills/)
- **Issues**: [github.com/pennytir/skills/issues](https://github.com/pennytir/skills/issues)
- **Discussions**: [github.com/pennytir/skills/discussions](https://github.com/pennytir/skills/discussions)