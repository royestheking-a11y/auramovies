# 🚀 How to Start the Server

## ⚠️ IMPORTANT: Always Kill Old Processes First

The 500 errors are usually caused by multiple server instances running. Follow these steps:

### **Step 1: Kill All Node Processes**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
pkill -9 -f "node" 
sleep 3
```

### **Step 2: Verify Port is Free**
```bash
lsof -i :3001
# Should show nothing or only the process you want
```

### **Step 3: Start Backend Server**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
npm run server
```

Or manually:
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
node server/index.js
```

You should see:
```
🔄 Initializing server...
✅ Connected to MongoDB successfully!
✅ Collections initialized
🚀 Server running on http://localhost:3001
✅ Ready to accept requests!
```

### **Step 4: Start Frontend (in another terminal)**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
npm run dev
```

## 🔧 Quick Fix Script

If you're getting 500 errors, run this:

```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
pkill -9 -f "node"
sleep 3
node server/index.js > /tmp/server.log 2>&1 &
sleep 5
curl http://localhost:3001/api/health
```

## ✅ Verify Server is Working

Test the endpoints:
```bash
# Health check
curl http://localhost:3001/api/health

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"auramovies","password":"auramovies878"}'

# Carousel
curl http://localhost:3001/api/carousel

# Movies
curl http://localhost:3001/api/movies
```

All should return JSON with `"success": true` or status `"ok"`.

## 🐛 Common Issues

1. **Port 3001 already in use**: Kill all node processes first
2. **500 errors**: Usually means server isn't running or multiple instances
3. **Empty responses**: Server might be hanging - restart it

## 📝 Notes

- Backend runs on port 3001
- Frontend runs on port 3000 and proxies `/api` requests to port 3001
- Always kill old processes before starting new ones

