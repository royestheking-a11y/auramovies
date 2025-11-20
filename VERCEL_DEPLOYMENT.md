# 🚀 Vercel Deployment Guide for AURAMOVIES

## ✅ Setup Complete

Your project is now configured for Vercel deployment!

## 📋 Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub/GitLab/Bitbucket Account**: Your code should be in a git repository
3. **MongoDB Atlas**: Your database should be accessible from Vercel

## 🔧 Deployment Steps

### **Step 1: Push Code to Git Repository**

```bash
git init
git add .
git commit -m "Initial commit - Ready for Vercel deployment"
git remote add origin <your-repository-url>
git push -u origin main
```

### **Step 2: Deploy to Vercel**

#### **Option A: Via Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import your Git repository
4. Configure the project:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

#### **Option B: Via Vercel CLI**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# For production deployment
vercel --prod
```

### **Step 3: Configure Environment Variables**

In your Vercel project dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add the following variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database?appName=appname
NODE_ENV=production
```

**Important**: 
- Replace `username`, `password`, `cluster`, and `database` with your actual MongoDB credentials
- Make sure your MongoDB Atlas IP whitelist includes `0.0.0.0/0` (all IPs) for Vercel

### **Step 4: Redeploy**

After adding environment variables:
1. Go to **Deployments** tab
2. Click the **"..."** menu on the latest deployment
3. Click **"Redeploy"**

## 📁 Project Structure

```
AURAMOVIES/
├── server/              # Express backend
│   ├── config/
│   │   └── database.js  # MongoDB connection
│   └── index.js         # Express app & API routes
├── src/                 # React frontend
├── public/              # Static assets (favicon, etc.)
├── vercel.json          # Vercel configuration
├── package.json         # Dependencies & scripts
└── vite.config.ts       # Vite configuration
```

## 🔑 Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.net/db?appName=app` |
| `NODE_ENV` | Node environment | `production` |

## 📝 How It Works

1. **Frontend**: Vite builds the React app into `build/` folder
2. **Backend**: Express server runs as a serverless function in Vercel
3. **Routes**: 
   - `/api/*` → Express serverless function
   - `/*` → React app (SPA)

## 🔍 Testing Deployment

After deployment, test these endpoints:

1. **Health Check**: `https://your-app.vercel.app/api/health`
2. **Login**: `POST https://your-app.vercel.app/api/auth/login`
3. **Movies**: `GET https://your-app.vercel.app/api/movies`
4. **Carousel**: `GET https://your-app.vercel.app/api/carousel`

## 🐛 Troubleshooting

### **Issue 1: 500 Errors on API Routes**

**Cause**: MongoDB connection not configured or database not accessible
**Fix**: 
- Check environment variables in Vercel dashboard
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check Vercel function logs in dashboard

### **Issue 2: Build Fails**

**Cause**: Missing dependencies or build configuration
**Fix**:
- Ensure all dependencies are in `package.json`
- Check build command: `npm run build`
- Verify output directory is `build`

### **Issue 3: Frontend Can't Reach API**

**Cause**: API_BASE_URL not configured correctly
**Fix**:
- The frontend uses `/api` which works on the same domain
- No changes needed if using relative paths

### **Issue 4: CORS Errors**

**Cause**: CORS not configured properly
**Fix**:
- Check `vercel.json` headers configuration
- Verify Express CORS settings in `server/index.js`

## 📊 Monitoring

- **Vercel Dashboard**: View deployments, logs, and analytics
- **Function Logs**: Check serverless function execution logs
- **Error Tracking**: Monitor API errors in Vercel dashboard

## 🔄 Updating Deployment

After making changes:

```bash
git add .
git commit -m "Update description"
git push
```

Vercel will automatically:
1. Detect the push
2. Build the project
3. Deploy to preview
4. (If main branch) Deploy to production

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/concepts/functions)
- [MongoDB Atlas IP Whitelist](https://docs.atlas.mongodb.com/security/ip-access-list/)

## ✅ Post-Deployment Checklist

- [ ] Environment variables configured
- [ ] MongoDB Atlas IP whitelist updated
- [ ] Health endpoint tested: `/api/health`
- [ ] Login endpoint tested: `/api/auth/login`
- [ ] Frontend loads correctly
- [ ] API calls work from frontend
- [ ] Error logs reviewed in Vercel dashboard

## 🎉 Success!

Once deployed, your app will be available at:
- **Production**: `https://your-app.vercel.app`
- **Preview**: `https://your-app-git-branch.vercel.app`

---

**Need Help?** Check the [Vercel Documentation](https://vercel.com/docs) or review the logs in your Vercel dashboard.

