# 🔧 Server Status & Quick Fix Guide

## ✅ Current Status

The backend server is **WORKING** correctly. All endpoints tested and responding properly.

## 🚀 How to Start the Server

### **Method 1: Using the Startup Script (Easiest)**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
./start-server.sh
```

### **Method 2: Using npm script**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
npm run server
```

### **Method 3: Manual start**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
pkill -9 -f "node"  # Kill any existing servers
sleep 3
node server/index.js
```

## ⚠️ Important: Always Kill Old Processes First!

If you see 500 errors, it's usually because:
1. **Multiple server instances** are running
2. **Old server** is still running on port 3001
3. **Server crashed** but process is still hanging

**Fix:**
```bash
pkill -9 -f "node"
sleep 3
node server/index.js
```

## ✅ Verify Server is Running

Check if server is running:
```bash
lsof -i :3001
# Should show node process
```

Test endpoints:
```bash
# Health check
curl http://localhost:3001/api/health

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"auramovies","password":"auramovies878"}'

# Carousel
curl http://localhost:3001/api/carousel
```

## 🔍 Troubleshooting

### **Issue 1: Port 3001 already in use**
```bash
pkill -9 -f "node"
sleep 3
node server/index.js
```

### **Issue 2: Server not responding**
```bash
# Check if server is running
ps aux | grep "node.*server"

# Check server logs
tail -f /tmp/server-start.log

# Restart server
pkill -9 -f "node"
node server/index.js
```

### **Issue 3: 500 Errors in Browser**

**Cause**: Server not running or multiple instances

**Fix**:
1. Kill all node processes: `pkill -9 -f "node"`
2. Wait 3 seconds
3. Start server: `node server/index.js`
4. Verify: `curl http://localhost:3001/api/health`

### **Issue 4: Frontend Can't Connect**

**Check**:
1. Is backend server running? (`lsof -i :3001`)
2. Is frontend running? (`npm run dev`)
3. Check Vite proxy in `vite.config.ts`
4. Check API_BASE_URL in `src/utils/api/config.ts` (should be `/api`)

## 📝 Quick Checklist

Before reporting errors:
- [ ] Killed all node processes
- [ ] Server is running (`lsof -i :3001`)
- [ ] Health endpoint works (`curl http://localhost:3001/api/health`)
- [ ] Frontend is running (`npm run dev`)
- [ ] Browser console shows correct API calls
- [ ] Checked server logs for errors

## 🎯 Expected Behavior

**Server should show:**
```
🔄 Initializing server...
✅ Connected to MongoDB successfully!
✅ Collections initialized
🚀 Server running on http://localhost:3001
✅ Ready to accept requests!
```

**All endpoints should return JSON:**
- Health: `{"status":"ok","mongodb":"connected",...}`
- Login: `{"success":true,"token":"admin-authenticated",...}`
- Carousel: `{"success":true,"carouselItems":[...]}`
- Messages: `{"success":true,"message":"Message sent successfully"}`

## 📊 Current Test Results

All endpoints tested and working:
- ✅ Health: Working
- ✅ Login: Working
- ✅ Carousel: Working
- ✅ Messages: Working

## 🚨 If Still Getting Errors

1. **Check server logs** in terminal where `node server/index.js` is running
2. **Check browser console** for actual error messages
3. **Check Network tab** in browser DevTools to see request/response
4. **Verify MongoDB connection** in server logs
5. **Test endpoints directly** with curl commands above

---

**Server Status**: ✅ **WORKING** (as of last check)

If you're still seeing errors, make sure the server is actually running and check the logs!

