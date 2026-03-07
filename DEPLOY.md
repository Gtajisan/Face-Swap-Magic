# Deployment Guide - Replit

This guide covers deploying your animated video portfolio on Replit.

## Prerequisites

- Replit account (free tier is sufficient)
- Project forked or created on Replit
- Node.js and npm pre-installed on Replit

## Quick Deploy on Replit

### Step 1: Push to Replit (if not already there)

If building locally and want to deploy to Replit:

```bash
# Clone the Replit project
git clone https://replit.com/@your-username/your-repl

# Copy your files into the Replit project
cp -r . /path/to/replit-project

# Commit and push
cd /path/to/replit-project
git add .
git commit -m "Add video portfolio"
git push
```

### Step 2: Install Dependencies

Replit will auto-install dependencies on startup. If not:

```bash
npm install
```

### Step 3: Run Development Server

Click the **Run** button in Replit, or execute:

```bash
npm run dev:client
```

The server will start on `https://your-repl.replit.dev`

### Step 4: View Your Video

- Open the Replit preview (bottom panel)
- Video auto-plays on load
- Preview link accessible to anyone you share it with

## Workflow Configuration

Replit is pre-configured with:

```bash
npm run dev:client
```

This runs Vite dev server on `0.0.0.0:5000`, proxied through Replit's domain.

## Exporting Video from Replit

### Method 1: In-Browser Export (Recommended)

1. Open your video in Replit preview
2. Click **Export** button (top-right corner)
3. Wait 3-5 minutes for render
4. Video downloads to your device

### Method 2: Screen Recording

If export times out:

1. **OBS Studio** (free, cross-platform)
   - Record preview at 1920x1080
   - Export as MP4

2. **ScreenFlow** (macOS)
   - Built-in screen recording
   - High quality output

3. **ShareX** (Windows)
   - Lightweight screen recorder
   - Quick setup

## Production Deployment

### Option A: Replit Always-On (Paid)

For persistent hosting:

1. Go to **Replit** → **Deployments**
2. Click **Deploy**
3. Choose **Always On** (requires Replit Core subscription)
4. Gets permanent URL at `your-repl.replit.dev`

### Option B: Vercel (Free)

Deploy static build to Vercel:

```bash
# Build the project
npm run build

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

This project includes a `vercel.json` file that:
- Sets the output directory to `dist/public` (matching `vite.config.ts`)
- Rewrites extensionless routes (app paths) to `index.html` so SPA routes do not return 404 while static assets are served normally

Your video will be live at your Vercel domain.

### Option C: GitHub Pages (Free)

1. Push to GitHub repository
2. Enable GitHub Pages in repo settings
3. Point to `dist/public` directory
4. Deploy on every push with GitHub Actions

## Environment Setup

### Vite Configuration

Already configured in `vite.config.ts`:

```typescript
server: {
  host: "0.0.0.0",
  allowedHosts: true,
}
```

No changes needed for Replit deployment.

### Build Output

Production build outputs to:

```
dist/public/
├── index.html
├── assets/
├── images/
└── videos/
```

## Performance Optimization

### For Replit Preview

- Video loads at 1920x1080 resolution
- Optimized for 24 FPS playback
- Smooth transitions on most devices

### For Download/Export

- Renders at full quality
- May take 3-10 minutes depending on scene complexity
- Export quality depends on browser capabilities

## Troubleshooting

### Video Won't Start

**Problem**: Preview shows blank screen  
**Solution**: 
- Wait 10 seconds for Vite to finish building
- Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
- Check browser console for errors (F12)

### Export Times Out

**Problem**: Export button doesn't complete  
**Solution**:
- Close other browser tabs
- Use Chrome/Edge (better compatibility than Firefox)
- Try exporting during off-peak hours
- Use screen recording as fallback

### Assets Not Loading

**Problem**: Images/videos show as broken  
**Solution**:
```bash
# Rebuild and clear cache
npm run build
npm cache clean --force
```

### Can't Access Preview Link

**Problem**: Preview URL not working  
**Solution**:
- Check that workflow is running (green dot next to "Start application")
- Restart workflow: Click stop, then run again
- Check Replit status page for outages

## Sharing Your Video

### Replit Preview Link

Share directly from Replit:
- Copy preview URL from Replit interface
- Anyone can view without account

### Embed in Portfolio

Add to your portfolio website:

```html
<iframe 
  width="1920" 
  height="1080" 
  src="https://your-repl.replit.dev" 
  frameborder="0" 
  allowfullscreen>
</iframe>
```

### Download MP4

Export using the in-browser export button:
- Gets saved to your Downloads folder
- Share on social media
- Embed in video platforms

## Monitoring & Analytics

To track views on Replit:

1. Go to **Tools** → **Deployments**
2. View traffic analytics
3. See number of visits and bandwidth usage

## Best Practices

✅ **Do**
- Use Chrome/Chromium for best export quality
- Test preview on multiple devices
- Keep video under 10 seconds per scene for smooth export
- Backup exported videos to cloud storage

❌ **Don't**
- Export during high-traffic times
- Use Firefox for video export (less reliable)
- Rely solely on browser export for archival
- Share raw Replit URLs with sensitive content

## Custom Domain

To use a custom domain on Replit:

1. Go to **Replit** → **Deployments**
2. Click your deployment
3. Add custom domain
4. Update DNS records at your registrar

## API Integration (Future)

If adding backend features:

1. Create `server/` directory
2. Add Express/Node.js endpoints
3. Connect to frontend via fetch/axios
4. Deploy server alongside frontend

*Note: Current setup is frontend-only.*

## Getting Help

- **Replit Docs**: https://docs.replit.com
- **Vite Docs**: https://vitejs.dev
- **Framer Motion**: https://www.framer.com/motion

## Summary

```bash
# Development
npm install
npm run dev:client

# Build
npm run build

# Deploy on Replit
# Click "Run" button in Replit interface

# Export Video
# Click "Export" button in video preview
```

That's it! Your video portfolio is now live and shareable. 🚀
