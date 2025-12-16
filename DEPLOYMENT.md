# GitHub Pages Deployment Guide

This document explains how to deploy Someone Else's Problem to GitHub Pages.

## Configuration Files

The following files have been configured for GitHub Pages deployment:

### 1. `next.config.ts`
- Configured for static export (`output: 'export'`)
- Images set to unoptimized mode
- BasePath set for GitHub Pages repository name

### 2. `.github/workflows/deploy.yml`
- Automated deployment workflow
- Triggers on push to main branch
- Can also be manually triggered

### 3. `public/.nojekyll`
- Prevents GitHub Pages from processing files with Jekyll

## Deployment Steps

### Initial Setup

1. **Create a GitHub repository** named `someoneelsesproblem`

2. **Enable GitHub Pages**:
   - Go to your repository Settings
   - Navigate to "Pages" in the left sidebar
   - Under "Build and deployment":
     - Source: Select "GitHub Actions"

3. **Push your code to GitHub**:
   ```bash
   cd sepsis-dashboard
   git add .
   git commit -m "Add GitHub Pages deployment configuration"
   git remote add origin https://github.com/YOUR_USERNAME/someoneelsesproblem.git
   git push -u origin main
   ```

4. **Wait for deployment**:
   - The GitHub Action will automatically run
   - Check the "Actions" tab in your repository to monitor progress
   - Once complete, your site will be live at:
     `https://YOUR_USERNAME.github.io/someoneelsesproblem/`

## Manual Deployment

If you prefer to deploy manually:

```bash
# Build the static site
npm run build

# The static files will be in the 'out' directory
# You can serve them with any static file server
```

## Updating the Site

To update the deployed site, simply push changes to the main branch:

```bash
git add .
git commit -m "Your update message"
git push
```

The GitHub Action will automatically rebuild and redeploy your site.

## Troubleshooting

### Build Fails
- Check the Actions tab for error logs
- Ensure all dependencies are in package.json
- Verify the build works locally with `npm run build`

### 404 Errors
- Make sure GitHub Pages is enabled in repository settings
- Verify the source is set to "GitHub Actions"
- Check that the basePath in next.config.ts matches your repository name

### Styles Not Loading
- Ensure the .nojekyll file is in the public directory
- Clear your browser cache
- Check browser console for any errors

## Local Testing

To test the static build locally:

```bash
# Build the site
npm run build

# Serve the out directory
npx serve out
```

Then open http://localhost:3000 in your browser.

## Notes

- All data processing happens client-side
- No server-side functionality required
- Perfect for GitHub Pages static hosting
- Free hosting with GitHub Pages
