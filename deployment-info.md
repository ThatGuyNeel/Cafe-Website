# Deployment to GitHub Pages

## Overview
This project can be deployed to GitHub Pages for free hosting of the static website.

## Prerequisites
- GitHub repository with `main` branch
- Node.js environment for building

## Build Steps
1. **Development Mode**:
   ```bash
   npm install
   npm run dev
   ```

2. **Production Build**:
   ```bash
   npm run build
   ```

3. **Deploy to GitHub Pages**:
   - Push to main branch
   - GitHub Actions will automatically build and deploy

## GitHub Actions Configuration
A `.github/workflows/gh-pages.yml` file is configured for automatic deployment to GitHub Pages when changes are pushed to the main branch.

## Build Output
After running `npm run build`:
- The `dist/` folder contains optimized static files
- Ready to be deployed to GitHub Pages

## Live Preview
The site preview is available at: https://your-username.github.io/project-name

## Security Notes
- No API keys or sensitive data should be committed to the repository
- Environment variables should be configured in the hosting platform
- The Gemini API key should be handled server-side in production deployments

## Production Build
```bash
NODE_ENV=production npm run build
```