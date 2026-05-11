# Production Setup & Configuration

## Quick Start to Production

### 1. Initialize Git Repository
```bash
cd /home/ubuntu/dudhrej-vadwala-app
git init
git add .
git commit -m "Shri Vadwala Mandir website - Production ready"
```

### 2. Build for Production
```bash
npm run build
```

The `dist/` folder is now ready for deployment.

### 3. Test Production Build Locally
```bash
npm run preview
```

Visit http://localhost:4173 to test the production build.

---

## Environment Variables

Create a `.env` file for production:

```
VITE_APP_TITLE=Shri Vadwala Mandir Dudhrejdham
VITE_APP_URL=https://dudhrejvadwala.com
VITE_CONTACT_EMAIL=dudhrejvadwala@gmail.com
VITE_CONTACT_PHONE=96879 21008
```

---

## Production Files Included

- ✅ `dist/` - Production build (ready to deploy)
- ✅ `vercel.json` - Vercel configuration
- ✅ `netlify.toml` - Netlify configuration
- ✅ `dist/.htaccess` - Apache routing configuration
- ✅ `DEPLOYMENT_GUIDE.md` - Complete deployment instructions

---

## Recommended Deployment Path

### For Easiest Setup (Recommended):
**Vercel** → Free tier, auto-deployment, custom domain

### For Good Alternative:
**Netlify** → Similar to Vercel, good features

### For Full Control:
**Traditional Hosting** → More control, requires more setup

### For High Traffic:
**AWS S3 + CloudFront** → Scalable, global CDN

---

## What's Included in dist/

```
dist/
├── index.html           # Main entry point
├── favicon.svg          # Website icon
├── icons.svg            # Icon assets
├── .htaccess            # Apache routing
├── vercel.json          # Vercel config
└── assets/
    ├── index-*.css      # Minified CSS
    └── index-*.js       # Minified JavaScript
```

All files are optimized for production:
- CSS minified
- JavaScript minified and bundled
- Images optimized
- Gzip compression ready

---

## Next Steps

1. Choose your deployment platform (Vercel recommended)
2. Follow the DEPLOYMENT_GUIDE.md for your platform
3. Connect your domain
4. Test the live website
5. Set up monitoring and analytics

---

**Ready to deploy!** 🚀
