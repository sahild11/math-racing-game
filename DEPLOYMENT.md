# Deploying Math Racing Game to Vercel

## Quick Deployment Options

### Option 1: Vercel CLI (Recommended)

1. **Install Vercel CLI globally** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Navigate to project directory**:
   ```bash
   cd /home/sahil/.gemini/antigravity/scratch/math-racing-game
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Login to your Vercel account (if not already logged in)
   - Confirm project settings
   - Deploy!

5. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Option 2: GitHub + Vercel (Automatic Deployments)

1. **Create a GitHub repository**:
   ```bash
   cd /home/sahil/.gemini/antigravity/scratch/math-racing-game
   git init
   git add .
   git commit -m "Initial commit: Math Racing Game"
   ```

2. **Push to GitHub**:
   - Create a new repository on GitHub
   - Follow GitHub's instructions to push your local repository

3. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it as a static site
   - Click "Deploy"

4. **Automatic deployments**:
   - Every push to your main branch will automatically deploy

### Option 3: Drag & Drop (Easiest)

1. **Zip the project folder** (optional):
   ```bash
   cd /home/sahil/.gemini/antigravity/scratch
   zip -r math-racing-game.zip math-racing-game
   ```

2. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in or create an account

3. **Deploy**:
   - Drag and drop the `math-racing-game` folder (or zip file) onto the Vercel dashboard
   - Vercel will automatically deploy your static site

## Project Configuration

The project includes a `vercel.json` file with the following configuration:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

This ensures all files are served correctly as a static site.

## Post-Deployment

After deployment, Vercel will provide you with:
- **Production URL**: Your live site URL (e.g., `math-racing-game.vercel.app`)
- **Preview URLs**: Unique URLs for each deployment
- **Custom Domain**: You can add your own custom domain in Vercel settings

## Environment & Requirements

- **No build step required**: This is a vanilla HTML/CSS/JavaScript app
- **No dependencies**: Everything runs in the browser
- **No server needed**: Fully static site
- **Browser compatibility**: Works on all modern browsers

## Troubleshooting

### If deployment fails:

1. **Check file structure**: Ensure `index.html` is in the root directory
2. **Verify vercel.json**: Make sure the configuration file is valid JSON
3. **Check console**: Look for any errors in Vercel's deployment logs

### If the app doesn't work after deployment:

1. **Check browser console**: Look for any JavaScript errors
2. **Verify file paths**: All paths should be relative (they are in this project)
3. **Test locally first**: Make sure the app works on `http://localhost:8000`

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel CLI Reference](https://vercel.com/docs/cli)
- [Custom Domains](https://vercel.com/docs/custom-domains)

---

## Quick Start (If you have npm/npx)

```bash
cd /home/sahil/.gemini/antigravity/scratch/math-racing-game
npx vercel
```

That's it! Your Math Racing Game will be live on Vercel! 🚀
