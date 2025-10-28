# Deployment Guide

## Quick Start - Development

```bash
cd conference-site
npm run dev
```

Visit http://localhost:3000 to see your site.

## Build for Production

```bash
npm run build
```

This creates a static site in the `out/` directory with:
- All pages as static HTML
- Optimized assets
- Sitemap.xml
- Robots.txt

## Deploy to Vercel (Recommended - 1 minute)

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
cd conference-site
vercel
```

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live at `https://your-project.vercel.app`

## Deploy to Netlify

1. Push code to GitHub
2. Go to https://netlify.com
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
6. Click "Deploy"

## Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"deploy": "npm run build && touch out/.nojekyll && gh-pages -d out -t true"
```

3. Deploy:
```bash
npm run deploy
```

4. Enable GitHub Pages in your repository settings

## Deploy to Any Static Host

After running `npm run build`, upload the contents of the `out/` directory to:
- AWS S3 + CloudFront
- Google Cloud Storage
- DigitalOcean Spaces
- Any web server (Apache, Nginx, etc.)

## Environment Variables

For production, update the site URL in `next-sitemap.config.js`:

```javascript
module.exports = {
  siteUrl: 'https://your-actual-domain.com',
  generateRobotsTxt: true,
};
```

## Performance Checklist

- [x] Static site generation enabled
- [x] Image optimization configured
- [x] Sitemap generated
- [x] Robots.txt generated
- [x] SEO metadata configured
- [x] Responsive design
- [x] Accessible navigation

## Testing Production Build Locally

```bash
# Build the site
npm run build

# Serve the static files (install serve first)
npx serve out

# Or use Python
cd out
python -m http.server 8000

# Visit http://localhost:8000
```

## Custom Domain Setup

### Vercel
1. Go to your project settings
2. Add your custom domain
3. Update DNS records as shown
4. SSL certificate is automatic

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Update DNS records
4. SSL is automatic via Let's Encrypt

## Monitoring & Analytics

Consider adding:
- Google Analytics
- Plausible Analytics (privacy-friendly)
- Vercel Analytics (if using Vercel)

Add tracking script to `app/layout.tsx`.

## Continuous Deployment

Both Vercel and Netlify automatically redeploy when you:
- Push to your main branch
- Merge a pull request
- Tag a release

## Troubleshooting

### Build fails locally
```bash
# Clear cache and rebuild
rm -rf .next out node_modules
npm install
npm run build
```

### Images not loading
- Ensure `unoptimized: true` is in next.config.ts for static export

### 404 on refresh
- Not an issue with static export
- All routes are pre-rendered as HTML files

## Support

For deployment issues:
- Vercel: https://vercel.com/support
- Netlify: https://answers.netlify.com
- GitHub Pages: https://docs.github.com/pages

For site issues:
- Check build logs
- Test locally with `npm run build && npx serve out`
- Verify all markdown files are in `/content`

