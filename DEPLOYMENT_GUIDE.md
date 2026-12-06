# GitHub Pages Deployment Guide - NIFTY 50 Gujarati Calendar

## Quick Start Guide

### Prerequisites
- GitHub account (free at github.com)
- Git installed on your system
- Project files in `C:\wamp64\www\niftyproject\frontend\`

## Step-by-Step Deployment

### Step 1: Initialize Git Repository

Open Command Prompt or Git Bash and run:

```bash
cd C:\wamp64\www\niftyproject\frontend
git init
git add .
git commit -m "Initial commit - NIFTY 50 Gujarati Calendar Frontend"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Fill in:
   - **Repository name**: `nifty-gujarati-calendar` (or your preferred name)
   - **Description**: NIFTY 50 Gujarati Calendar with Historical Analytics
   - **Public**: ✅ Check this (required for GitHub Pages)
   - Leave other options as default
5. Click **Create repository**

### Step 3: Push to GitHub

Copy the repository URL from GitHub (looks like: `https://github.com/YOUR_USERNAME/nifty-gujarati-calendar.git`)

Then run in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nifty-gujarati-calendar.git
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Enable GitHub Pages

1. On GitHub, go to your repository
2. Click **Settings** (top-right, gear icon)
3. In the left sidebar, click **Pages**
4. Under **Build and deployment**:
   - **Source**: Select **Deploy from a branch**
   - **Branch**: Select `main`
   - **Folder**: `/ (root)`
5. Click **Save**

### Step 5: Access Your Website

After 1-2 minutes, your website will be available at:
```
https://YOUR_USERNAME.github.io/nifty-guarati-calendar/
```

## Updating Your Website

### Method 1: From Your Local Machine

1. Make changes to your files
2. Run:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push
   ```
3. GitHub Pages will automatically rebuild and deploy

### Method 2: Directly on GitHub

1. Go to your repository on GitHub
2. Click on a file to edit it
3. Make changes
4. Click "Commit changes"
5. GitHub Pages will automatically rebuild

## Updating Data

### From PHP Version (if you have the backend)

1. Run the export script:
   ```
   http://localhost/niftyproject/database/export_to_json.php
   ```
2. This will download `nifty-data.json`
3. Replace the file in `frontend/data/nifty-data.json`
4. Commit and push to GitHub

### Manual Update

1. Open `frontend/data/nifty-data.json`
2. Add new records to the JSON array
3. Save the file
4. Commit and push to GitHub

## Custom Domain (Optional)

If you want a custom domain (e.g., `niftygujarati.com`):

1. **Register a domain** (Namecheap, GoDaddy, etc.)
2. **Configure DNS:**
   - Go to your domain registrar
   - Add a CNAME record pointing to:
     - `YOUR_USERNAME.github.io`
3. **Configure GitHub Pages:**
   - Go to repository Settings → Pages
   - Under "Custom domain", enter your domain
   - GitHub will provide DNS records to add
4. **Verify:** Your domain should be accessible within minutes

## Troubleshooting

### Site Not Showing

- Wait 1-2 minutes after pushing (GitHub Pages takes time to build)
- Check GitHub Actions tab to see if build succeeded
- Ensure your repository is public (private repos don't work with GitHub Pages)

### Charts Not Displaying

- Check internet connection (Chart.js loaded from CDN)
- Open browser console (F12) for JavaScript errors
- Verify `nifty-data.json` is properly formatted JSON

### Data Not Loading

- Check that `nifty-data.json` is in the `data/` folder
- Verify JSON is valid (use a JSON validator)
- Check browser console for errors

### 404 Error

- Ensure GitHub Pages is enabled in repository settings
- Check that `index.html` is in the root folder
- Wait for GitHub Pages to finish building

## Benefits of GitHub Pages

- **Free hosting** - No cost
- **HTTPS included** - SSL certificate automatically
- **CDN included** - Fast global access
- **Auto-deploys** - Updates on git push
- **Custom domains** - Use your own domain
- **Version control** - Track all changes with Git
- **Rollback** - Easy to revert to previous versions

## Advanced: Using Custom Domain

If you already own a domain:

1. Purchase domain from registrar (Namecheap ~$10/year)
2. Go to registrar's DNS settings
3. Add CNAME record:
   - Name: `@` (or `www`)
   - Type: CNAME
   - Value: `YOUR_USERNAME.github.io`
4. Wait for DNS propagation (up to 48 hours)
5. Configure custom domain in GitHub Pages settings

## File Structure After Deployment

```
Your repository on GitHub:
├── index.html
├── styles.css
�## Step 1: Initialize Git Repository

Open Command Prompt or Git Bash and run:

```bash
cd C:\wamp64\www\niftyproject\frontend
git init
git add .
git commit -m "Initial commit - NIFTY 50 Gujarati Calendar Frontend"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com and sign in
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Fill in:
   - **Repository name**: `nifty-gujarati-calendar` (or your preferred name)
   - **Description**: NIFTY 50 Gujarati Calendar with Historical Analytics
   - **Public**: ✅ Check this (required for GitHub Pages)
   - Leave other options as default
5. Click **Create repository**

### Step 3: Push to GitHub

Copy the repository URL from GitHub (looks like: `https://github.com/YOUR_USERNAME/nifty-gujarati-calendar.git`)

Then run in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nifty-guarati-calendar.git
git branch -M main
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Enable GitHub Pages

1. On GitHub, go to your repository
2. Click **Settings** (top-right, gear icon)
3. In the left sidebar, click **Pages**
4. Under **Build and deployment**:
   - **Source**: Select **Deploy from a branch**
   - **Branch**: Select `main`
   - **Folder**: `/` (root)
5. Click **Save**

### Step 5: Access Your Website

After 1-2 minutes, your website will be available at:
```
https://YOUR_USERNAME.github.io/nifty-guarati-calendar/
```

## Updating Your Website

### Method 1: From Your Local Machine

1. Make changes to your files
2. Run:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push
   ```
3. GitHub Pages will automatically rebuild and deploy

### Method 2: Directly on GitHub

1. Go to your repository on GitHub
2. Click on a file to edit it
3. Make changes
4. Click "Commit changes"
5. GitHub Pages will automatically rebuild

## Updating Data

### From PHP Version (if you have the backend)

1. Run the export script:
   ```
   http://localhost/niftyproject/database/export_to_json.php
   ```
2. This will download `nifty-data.json`
3. Replace the file in `frontend/data/nifty-data.json`
4. Commit and push to GitHub

### Manual Update

1. Open `frontend/data/nifty-data.json`
2. Add new records to the JSON array
3. Save the file
4. Commit and push to GitHub

## Custom Domain (Optional)

If you want a custom domain (e.g., `niftygujarati.com`):

1. **Register a domain** (Namecheap, GoDaddy, etc.)
2. **Configure DNS:**
   - Go to your domain registrar
   - Add a CNAME record pointing to:
     - `YOUR_USERNAME.github.io`
3. **Configure GitHub Pages:**
   - Go to repository Settings → Pages
   - Under "Custom domain", enter your domain
   - GitHub will provide DNS records to add
4. **Verify:** Your domain should be accessible within minutes

## Troubleshooting

### Site Not Showing

- Wait 1-2 minutes after pushing (GitHub Pages takes time to build)
- Check GitHub Actions tab to see if build succeeded
- Ensure your repository is public (private repos don't work with GitHub Pages)

### Charts Not Displaying

- Check internet connection (Chart.js loaded from CDN)
- Open browser console (F12) for JavaScript errors
- Verify `nifty-data.json` is properly formatted JSON

### Data Not Loading

- Check that `nifty-data.json` is in the `data/` folder
- Verify JSON is valid (use a JSON validator)
- Check browser console for errors

### 404 Error

- Ensure GitHub Pages is enabled in repository settings
- Check that `index.html` is in the root folder
- Wait for GitHub Pages to finish building

## Benefits of GitHub Pages

- **Free hosting** - No cost
- **HTTPS included** - SSL certificate automatically
- **CDN included** - Fast global access
- **Auto-deploys** - Updates on git push
- **Custom domains** - Use your own domain
- **Version control** - Track all changes with Git
- **Rollback** - Easy to revert to previous versions

## Advanced: Using Custom Domain

If you already own a domain:

1. Purchase domain from registrar (Namecheap ~$10/year)
2. Go to registrar's DNS settings
3. Add CNAME record:
   - Name: `@` (or `www`)
   - Type: CNAME
   - Value: `YOUR_USERNAME.github.io`
4. Wait for DNS propagation (up to 48 hours)
5. Configure custom domain in GitHub Pages settings

## File Structure After Deployment

```
Your repository on GitHub:
├── index.html
├── styles.css
├── analytics.js
└── data/
    └── nifty-data.json
```

GitHub Pages will serve these files directly.

## Alternative Hosting Options

If GitHub Pages doesn't work for you:

### Netlify
1. Sign up at netlify.com
2. Drag and drop the `frontend` folder
3. Get a URL like `nifty-calendar.netlify.app`

### Vercel
1. Sign up at vercel.com
2. Import your GitHub repository
3. Auto-deploys on push

### Surge.sh
```bash
npm install -g surge
cd frontend
surge
```

## Data Management

### Initial Data Import

The frontend version comes with sample data in `nifty-data.json`. To import all your data from the PHP version:

1. Run: `http://localhost/niftyproject/database/export_to_json.php`
2. Download the JSON file
3. Replace `frontend/data/nifty-data.json` with the downloaded file
4. Commit and push to GitHub

### Adding New Data

Option 1: Edit JSON directly
- Open `frontend/data/nifty-data.json`
- Add new records to the array
- Save and commit

Option 2: Use the PHP admin panel
- Add records via admin.php
- Run export_to_json.php
- Replace frontend data file
- Commit and push

## Performance Tips

- Keep JSON file size under 1MB for optimal loading
- Minify CSS and JavaScript for production
- Use a CDN for Chart.js (already implemented)
- Enable compression on GitHub Pages (automatic)

## Security Considerations

- **No sensitive data in repository** - Ensure no passwords or API keys
- **Public repository** - All data in nifty-data.json will be public
- **No admin panel** - Frontend version is read-only for visitors
- **Data validation** - Consider adding client-side validation if allowing user input

## Support

For issues:
1. Check browser console for errors
2. Verify JSON format
3. Test locally before deploying
4. Check GitHub Actions build logs

## Common Issues and Solutions

### Issue: "404 Not Found"
**Solution:** Wait 2-3 minutes for GitHub Pages to build, then refresh

### Issue: Charts not rendering
**Solution:** Check if Chart.js CDN is accessible (internet connection required)

### Issue: Data not loading
**Solution:** Verify nifty-data.json path is correct and file is valid JSON

### Issue: Styles not applying
**Solution:** Clear browser cache, check styles.css is linked correctly

## Conclusion

Your NIFTY 50 Gujarati Calendar is now live on GitHub Pages! Access it from anywhere in the world using your public URL.
