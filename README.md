# International Conference for Graduate Students Website

A modern, static conference website built with Next.js 14, featuring markdown-based content management and a clean, professional design.

## 🚀 Features

- **Static Site Generation**: Fully static website for optimal performance
- **Markdown Content**: Easy content management with MD/MDX files
- **Responsive Design**: Mobile-first design that works on all devices
- **SEO Optimized**: Built-in SEO with metadata and sitemap generation
- **Modern UI**: Clean, conference-appropriate design with Tailwind CSS
- **Accessible**: WCAG compliant with semantic HTML
- **Fast Performance**: Optimized for Lighthouse scores ≥95

## 📋 Pages

- Home (/)
- Objectives (/objectives)
- Registration and Submission (/registration)
- Important Dates and Program (/program)
- Committees (/committees)
- Awards (/awards)
- Sponsors (/sponsors)
- Contact (/contact)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with Typography plugin
- **Content**: Markdown/MDX with gray-matter
- **Deployment**: Static export for Vercel/Netlify/GitHub Pages
- **SEO**: next-seo, next-sitemap

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

## 📝 Content Management

### Adding/Editing Pages

All content is stored in `/content` directory as Markdown files with YAML frontmatter:

```markdown
---
title: Page Title
slug: page-slug
description: Page description for SEO
updated: 2025-10-29
layout: default
nav_weight: 1
---

Your markdown content here...
```

### Frontmatter Fields

- `title`: Page title (appears in header and meta tags)
- `slug`: URL path (e.g., "objectives" → /objectives)
- `description`: Meta description for SEO
- `updated`: Last update date (YYYY-MM-DD)
- `layout`: Layout type (currently "default")
- `nav_weight`: Navigation order (0 = first)

### Content Structure

```
/content
  /home.md              # Homepage content
  /objectives.md        # Conference objectives
  /registration.md      # Registration info
  /program.md          # Schedule and dates
  /committees.md       # Committee members
  /awards.md           # Awards information
  /sponsors.md         # Sponsors and partners
  /contact.md          # Contact information
```

## 🎨 Customization

### Colors

Primary colors can be customized in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... other shades
    900: '#0c4a6e',
  },
}
```

### Navigation

Update navigation items in `components/Header.tsx`:

```typescript
const navigation = [
  { name: 'Home', href: '/' },
  // Add more items...
];
```

### Hero Section

Edit the Hero component in `components/Hero.tsx` to update dates, location, and call-to-action buttons.

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `out`

### GitHub Pages

1. Build the site: `npm run build`
2. Deploy the `out` directory to GitHub Pages

### Custom Server

```bash
# Build static files
npm run build

# The 'out' directory contains all static files
# Upload to any static hosting provider
```

## 📊 Performance

The site is optimized for:
- Lighthouse Performance: ≥95
- Lighthouse Accessibility: ≥95
- SEO: Automatic sitemap and robots.txt
- Mobile-first responsive design

## 🔍 SEO Configuration

SEO settings are in:
- `app/layout.tsx` - Global metadata
- `next-sitemap.config.js` - Sitemap configuration
- Individual pages have custom metadata

Update the site URL in `next-sitemap.config.js`:

```javascript
module.exports = {
  siteUrl: 'https://your-domain.com',
  // ...
};
```

## 📁 Project Structure

```
conference-site/
├── app/                    # Next.js App Router pages
│   ├── [slug]/            # Dynamic routes for content pages
│   ├── layout.tsx         # Root layout with header/footer
│   ├── page.tsx           # Homepage
│   ├── not-found.tsx      # 404 page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer
│   ├── Hero.tsx           # Hero section
│   └── MarkdownContent.tsx # MDX renderer
├── content/               # Markdown content files
│   ├── home.md
│   ├── objectives.md
│   └── ...
├── lib/                   # Utility functions
│   └── markdown.ts        # Markdown parsing
├── public/                # Static assets
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
└── next-sitemap.config.js # Sitemap configuration
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `npm run dev`
5. Build to verify: `npm run build`
6. Submit a pull request

## 📄 License

© 2026 An-Najah National University. All rights reserved.

## 📧 Contact

For questions about the conference:
- Website: [Your Website URL]
- Email: info@fgsconf.najah.edu
- Phone: +970-9-234-5678

For technical issues with the website:
- Create an issue in the GitHub repository
- Contact: technical@fgsconf.najah.edu
