# 📰 News Site

A Gulf News-style news website built with Next.js and Tailwind CSS.

## Features

- 🎨 Gulf News-inspired design
- 📝 Markdown-based article management
- 📱 Fully responsive
- 🚀 Ready for deployment on Vercel/Netlify

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`

### 3. Build for production

```bash
npm run build
```

## Adding Articles

Create a new `.md` file in `content/articles/`:

```markdown
---
title: "Your Article Title"
description: "A short description for the article preview"
date: "2026-02-16"
author: "Your Name"
category: "Category"
tags: ["tag1", "tag2"]
---

Your article content here. Supports Markdown formatting.

## Subtitle

More content...
```

### Frontmatter Fields

| Field | Description |
|-------|-------------|
| `title` | Article title (required) |
| `description` | Short description for preview |
| `date` | Publication date (YYYY-MM-DD) |
| `author` | Author name |
| `category` | Article category (UAE, World, Business, etc.) |
| `tags` | Array of related topics |

### Markdown Support

- **Headings**: `## Heading 2`, `### Heading 3`
- **Bold**: `**bold text**`
- **Italic**: `*italic text*`
- **Lists**: `- Item` or `1. Item`
- **Quotes**: `> Blockquote`
- **Links**: `[Link text](url)`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Netlify

1. Push to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Output directory: `out`

## Project Structure

```
news-site/
├── content/articles/     # Markdown article files
├── components/           # React components
├── lib/                  # Utility functions
├── pages/                # Next.js pages
│   ├── index.js          # Homepage (article list)
│   └── article/[slug].js # Article detail page
├── public/               # Static assets
└── styles/               # Global styles
```

## Customization

### Colors

Edit `tailwind.config.js` to change colors:

```javascript
colors: {
  'gulf-blue': '#0B4D96',  // Primary blue
  'gulf-light': '#F4F7FB', // Light background
  'gulf-gray': '#6B7280',  // Secondary text
}
```

### Header Links

Edit `components/Header.js` to modify navigation.

---

Built with ❤️ by 小白
