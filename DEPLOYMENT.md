# Deployment Guide

This portfolio website is configured for automatic deployment to GitHub Pages using GitHub Actions.

## 🚀 Automatic Deployment

The website will automatically deploy when you push to the `main` branch. The deployment process:

1. **Build**: Next.js builds the static site
2. **Export**: Static files are generated in the `out` directory
3. **Deploy**: Files are uploaded to GitHub Pages

## 📋 Manual Deployment Steps

If you need to deploy manually:

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build the site**:
   ```bash
   npm run build
   ```

3. **Static files are generated** in the `out` directory

4. **Upload to GitHub Pages**:
   - Go to your repository settings
   - Navigate to Pages section
   - Select "Deploy from a branch"
   - Choose the `out` directory or `gh-pages` branch

## 🔧 Configuration

### GitHub Pages Settings

1. Go to your repository on GitHub
2. Click on "Settings"
3. Scroll down to "Pages" section
4. Under "Source", select "GitHub Actions"

### Custom Domain (Optional)

If you want to use a custom domain:

1. Add a `CNAME` file in the `public` directory with your domain
2. Configure DNS settings to point to GitHub Pages

## 📁 File Structure

After building, the static files are in the `out` directory:

```
out/
├── index.html          # Main page
├── 404.html           # Error page
├── _next/             # Next.js assets
├── favicon.svg        # Site icon
├── robots.txt         # SEO file
└── site.webmanifest   # PWA manifest
```

## 🐛 Troubleshooting

### Build Fails
- Check for TypeScript errors: `npm run build`
- Verify all dependencies are installed: `npm install`

### Deployment Fails
- Check GitHub Actions logs in your repository
- Ensure GitHub Pages is enabled in repository settings
- Verify the workflow file is in `.github/workflows/`

### Site Not Loading
- Check if the `out` directory contains files
- Verify GitHub Pages is pointing to the correct source
- Check browser console for JavaScript errors

## 📞 Support

For deployment issues, check:
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Next.js Static Export Guide](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
