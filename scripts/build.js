import fs from 'fs';
import path from 'path';

// Configuration
const SKILLS_DIR = path.resolve('./skills');
const OUTPUT_DIR = path.resolve('./dist');
const INDEX_FILE = path.resolve('./dist/skills-index.json');

// Read all skill directories
function getSkills() {
  const skills = [];
  if (!fs.existsSync(SKILLS_DIR)) {
    return skills;
  }
  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      const skillPath = path.join(SKILLS_DIR, entry.name);
      const metaPath = path.join(skillPath, 'meta.json');
      
      let meta = {
        title: entry.name.replace(/-/g, ' '),
        description: '',
        tags: [],
        category: 'general',
      };
      
      if (fs.existsSync(metaPath)) {
        try {
          meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        } catch (e) {
          console.error(`Error reading ${metaPath}:`, e.message);
        }
      }
      
      skills.push({
        name: entry.name,
        title: meta.title,
        description: meta.description,
        tags: meta.tags || [],
        category: meta.category || 'general',
      });
    }
  }
  return skills;
}

// Generate skill index JSON for client-side flexsearch
function generateIndexJson(skills) {
  // Create a simple index structure for flexsearch in the browser
  const indexData = {
    version: 0.8,
    tokens: {},
    documents: {},
  };
  
  // Build token -> [doc indices] mapping
  const tokens = {};
  const documents = {};
  
  skills.forEach((skill, i) => {
    documents[i] = {
      title: skill.title,
      description: skill.description,
      tags: skill.tags,
      category: skill.category,
      name: skill.name,
    };
    
    // Tokenize title and tags
    const allText = (skill.title + ' ' + skill.tags.join(' ')).toLowerCase();
    const tokenWords = allText.split(/\s+/).filter(t => t.length > 2);
    
    tokenWords.forEach(word => {
      if (!tokens[word]) {
        tokens[word] = [];
      }
      tokens[word].push(i);
    });
  });
  
  indexData.tokens = tokens;
  indexData.documents = documents;
  
  return indexData;
}

// Generate HTML for a skill
function generateSkillHtml(skill) {
  const tagsHtml = (skill.tags || []).map(tag => {
    return '<span class="tag">' + escapeHtml(tag) + '</span>';
  }).join(' ');
  
  const categoryHtml = skill.category ? '• ' + escapeHtml(skill.category) : '';
  
  return '<article class="skill-post">' +
    '<h1>' + escapeHtml(skill.title) + '</h1>' +
    '<p class="skill-meta">' + tagsHtml + ' ' + categoryHtml + '</p>' +
    '<div class="skill-content">' + escapeHtml(skill.description) + '</div>' +
    '</article>';
}

// Generate the main index page
function generateIndexPage(skills) {
  var skillsHtml = skills.map(function(skill) {
    return generateSkillHtml(skill);
  }).join('');
  
  return '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
    '<title>Skills Repository</title>' +
    '<link rel="stylesheet" href="/styles.css">' +
    '</head>' +
    '<body>' +
    '<header>' +
    '<h1>Skills</h1>' +
    '<p class="lead">A curated collection of skills and knowledge resources</p>' +
    '</header>' +
    
    '<section class="skills-grid">' +
    skillsHtml +
    '</section>' +
    
    '<footer>' +
    '<p>&copy; ' + new Date().getFullYear() + ' Pennytir Labs. CC0 1.0 Universal.</p>' +
    '</footer>' +
    
    '<script>' +
    'window.skillsIndex = ' + JSON.stringify(generateIndexJson(skills)) + ';' +
    '</script>' +
    '</body>' +
    '</html>';
}

// Escape HTML special characters
function escapeHtml(text) {
  if (typeof text !== 'string') return String(text);
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Main
function main() {
  console.log('Building skills site...');
  
  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Get all skills
  var skills = getSkills();
  console.log('Found ' + skills.length + ' skills');
  
  // Generate index JSON for client-side search
  var indexData = generateIndexJson(skills);
  fs.writeFileSync(INDEX_FILE, JSON.stringify(indexData));
  console.log('Generated skills-index.json');
  
  // Generate index page
  var indexHtml = generateIndexPage(skills);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), indexHtml);
  console.log('Generated index.html');
  
  // Generate individual skill pages
  skills.forEach(function(skill) {
    var skillHtml = generateSkillHtml(skill);
    var skillDir = path.join(OUTPUT_DIR, 'skills', skill.name);
    
    if (!fs.existsSync(skillDir)) {
      fs.mkdirSync(skillDir, { recursive: true });
    }
    
    fs.writeFileSync(path.join(skillDir, 'index.html'), skillHtml);
  });
  console.log('Generated skill pages');
  
  // Generate CSS
  var css = [
    ':root {',
    '  --bg: #ffffff;',
    '  --fg: #1a1a1a;',
    '  --muted: #666666;',
    '  --accent: #3b82f6;',
    '  --card: #f8f8f8;',
    '}',
    '',
    'body {',
    '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;',
    '  line-height: 1.6;',
    '  color: var(--fg);',
    '  max-width: 800px;',
    '  margin: 0 auto;',
    '  padding: 2rem;',
    '  background: var(--bg);',
    '}',
    '',
    'header {',
    '  margin-bottom: 3rem;',
    '}',
    '',
    'h1 {',
    '  font-size: 2.5rem;',
    '  margin-bottom: 0.5rem;',
    '}',
    '',
    '.lead {',
    '  color: var(--muted);',
    '  font-size: 1.2rem;',
    '}',
    '',
    '.skills-grid {',
    '  display: grid;',
    '  gap: 2rem;',
    '}',
    '',
    '.skill-post {',
    '  background: var(--card);',
    '  border-radius: 8px;',
    '  padding: 1.5rem;',
    '  margin-bottom: 1rem;',
    '  transition: transform 0.2s;',
    '}',
    '',
    '.skill-post:hover {',
    '  transform: translateY(-2px);',
    '}',
    '',
    '.skill-meta {',
    '  color: var(--muted);',
    '  font-size: 0.875rem;',
    '  margin-bottom: 1rem;',
    '  display: flex;',
    '  flex-wrap: wrap;',
    '  gap: 0.5rem;',
    '}',
    '',
    '.tag {',
    '  background: #e5e5e5;',
    '  color: #1a1a1a;',
    '  padding: 0.2rem 0.5rem;',
    '  border-radius: 4px;',
    '  font-size: 0.75rem;',
    '  margin-right: 0.2rem;',
    '}',
    '',
    '.skill-content {',
    '  line-height: 1.6;',
    '}',
    '',
    '.search-container {',
    '  max-width: 600px;',
    '  margin: 2rem auto;',
    '}',
    '',
    'input.search-input {',
    '  width: 100%;',
    '  padding: 0.75rem;',
    '  font-size: 1rem;',
    '  border: 1px solid #ddd;',
    '  border-radius: 4px;',
    '  margin-bottom: 1rem;',
    '}',
    '',
    '.search-results {',
    '  list-style: none;',
    '  padding: 0;',
    '  margin: 0;',
    '}',
    '',
    '.search-results li {',
    '  padding: 0.5rem;',
    '  border-bottom: 1px solid #eee;',
    '}',
    '',
    '.search-results li a {',
    '  color: var(--accent);',
    '  text-decoration: none;',
    '}',
    '',
    'footer {',
    '  margin-top: 3rem;',
    '  padding-top: 1rem;',
    '  border-top: 1px solid #eee;',
    '  color: var(--muted);',
    '  font-size: 0.875rem;',
    '}',
    '',
    '@media (max-width: 600px) {',
    '  body {',
    '    padding: 1rem;',
    '  }',
    '',
    '  .skills-grid {',
    '    grid-template-columns: 1fr;',
    '  }',
    '}',
  ].join('\n');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'styles.css'), css);
  console.log('Generated styles.css');
  
  console.log('Build complete!');
}

main();