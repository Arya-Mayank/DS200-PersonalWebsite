# Complete Guide: Deploying Mayank Arya Portfolio to GitHub Pages

This guide will walk you through deploying your Next.js portfolio website to GitHub Pages step by step.

## Prerequisites

- A GitHub account
- Git installed on your computer
- Node.js installed (for local testing)

## Step 1: Create a GitHub Repository

1. **Go to GitHub.com** and sign in to your account
2. **Click the "+" icon** in the top right corner and select "New repository"
3. **Repository settings:**
   - Repository name: `PersonalWebsite` (or any name you prefer)
   - Description: "Mayank Arya - Systems and AI Researcher Portfolio"
   - Make it **Public** (required for free GitHub Pages)
   - **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. **Click "Create repository"**

## Step 2: Upload Your Code to GitHub

### Option A: Using Git Command Line (Recommended)

1. **Open terminal/command prompt** in your project folder
2. **Initialize Git repository** (if not already done):
   ```bash
   git init
   ```

3. **Add all files to Git:**
   ```bash
   git add .
   ```

4. **Create initial commit:**
   ```bash
   git commit -m "Initial commit: Portfolio website setup"
   ```

5. **Add GitHub remote:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/PersonalWebsite.git
   ```
   (Replace `YOUR_USERNAME` with your actual GitHub username)

6. **Push to GitHub:**
   ```bash
   git push -u origin main
   ```

### Option B: Using GitHub Desktop

1. **Download and install** GitHub Desktop
2. **Clone your repository** or add your local folder
3. **Commit and push** your changes

### Option C: Drag and Drop Upload

1. **Go to your GitHub repository** page
2. **Click "uploading an existing file"**
3. **Drag and drop** all your project files
4. **Add commit message** and click "Commit changes"

## Step 3: Enable GitHub Pages

1. **Go to your repository** on GitHub
2. **Click on "Settings"** tab (in the repository navigation bar)
3. **Scroll down** to find "Pages" in the left sidebar
4. **Under "Source"**, select **"GitHub Actions"**
5. **Save the settings**

## Step 4: Configure GitHub Actions (Already Done!)

Your project already includes the GitHub Actions workflow file (`.github/workflows/deploy.yml`) and the correct Next.js configuration for GitHub Pages. This will automatically:
- Build your Next.js application with the correct base path
- Generate static files optimized for GitHub Pages
- Deploy to GitHub Pages

**Important**: The `next.config.js` is configured to:
- Use `/PersonalWebsite` as base path only in production
- Keep local development working normally
- Generate static export for GitHub Pages

The workflow will trigger automatically when you push to the `main` branch.

## Step 5: Deploy Your Website

1. **Make sure all your code is pushed** to the main branch
2. **Go to "Actions" tab** in your GitHub repository
3. **You should see a workflow running** called "Deploy to GitHub Pages"
4. **Wait for it to complete** (usually takes 2-5 minutes)
5. **Check the workflow status** - it should show a green checkmark when successful

## Step 6: Access Your Live Website

1. **Go back to Settings > Pages**
2. **Your website URL** will be displayed under "Visit site"
3. **The URL format** will be: `https://YOUR_USERNAME.github.io/PersonalWebsite`

## Step 7: Custom Domain (Optional)

If you want to use a custom domain (e.g., `mayankarya.com`):

1. **In Settings > Pages**, scroll down to "Custom domain"
2. **Enter your domain name**
3. **Configure DNS settings** with your domain provider:
   - Add a CNAME record pointing to `YOUR_USERNAME.github.io`
4. **Enable "Enforce HTTPS"** once DNS is configured

## Troubleshooting Common Issues

### Issue 1: Workflow Fails to Run
**Solution:**
- Check that the `.github/workflows/deploy.yml` file exists
- Ensure you have the correct permissions (repository must be public or you need GitHub Pro)
- Check the Actions tab for error messages

### Issue 2: Website Shows 404 Error
**Solution:**
- Wait 5-10 minutes after deployment (GitHub Pages can be slow)
- Check that the workflow completed successfully
- Verify the repository is public

### Issue 3: Build Errors
**Solution:**
- Check the Actions tab for build error details
- Ensure all dependencies are in `package.json`
- Make sure there are no syntax errors in your code

### Issue 4: Styling Not Working
**Solution:**
- Verify that TailwindCSS is properly configured
- Check that all CSS files are being generated
- Ensure the build process completes without errors

## Updating Your Website

To update your website after making changes:

1. **Make your changes** locally
2. **Test locally** with `npm run dev`
3. **Commit and push** your changes:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push origin main
   ```
4. **GitHub Actions will automatically deploy** the changes
5. **Check the Actions tab** to ensure deployment succeeds

## Important Notes

- **Repository must be public** for free GitHub Pages hosting
- **Changes take 2-5 minutes** to appear on the live site
- **GitHub Pages has a 1GB storage limit** (plenty for your portfolio)
- **Custom domains** can take up to 24 hours to propagate

## Your Website Structure

After deployment, your website will have:
- **Homepage**: Hero section with your introduction
- **About**: Your background and research focus
- **Projects**: Showcase of your work
- **Publications**: Your research papers
- **Talks**: Presentations you've given
- **Achievements**: Academic accomplishments
- **Skills**: Technical expertise
- **Contact**: Your contact information

## Final Checklist

- [ ] GitHub repository created and public
- [ ] Code uploaded to GitHub
- [ ] GitHub Pages enabled with GitHub Actions source
- [ ] First deployment completed successfully
- [ ] Website accessible at `https://YOUR_USERNAME.github.io/PersonalWebsite`
- [ ] All sections display correctly
- [ ] Links and social media icons work
- [ ] Mobile responsiveness verified

## Support

If you encounter issues:
1. Check the GitHub Actions logs in your repository
2. Verify all files are uploaded correctly
3. Ensure the repository is public
4. Check GitHub Pages documentation: https://docs.github.com/en/pages

---

**Congratulations!** Your portfolio website should now be live and accessible to the world. Share the link with potential employers, collaborators, and in your professional profiles.
