# 🔧 Fix Browser 500 Errors

## ✅ Server Status: WORKING

The backend server is **running correctly** and all endpoints are responding properly.

## 🐛 If You See 500 Errors in Browser

### **Step 1: Verify Server is Running**

```bash
# Check if server is running
ps aux | grep "node.*server"

# Test endpoints directly
curl http://localhost:3001/api/health
```

**Should return**: `{"status":"ok","mongodb":"connected",...}`

### **Step 2: Restart Both Servers**

**Terminal 1 - Backend:**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
./start-server.sh
```

**Terminal 2 - Frontend:**
```bash
cd /Users/mdsunny/Downloads/AURAMOVIES
npm run dev
```

### **Step 3: Hard Refresh Browser**

- **Chrome/Edge**: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- **Firefox**: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)
- **Safari**: `Cmd+Option+R`

### **Step 4: Check Browser Console**

Open DevTools (F12) and check:
- **Console tab**: Look for actual error messages
- **Network tab**: Check if requests are being made
  - URL should be `http://localhost:3000/api/...` (through Vite proxy)
  - Status should be `200` not `500`
  - Response should be JSON

### **Step 5: Verify Proxy Configuration**

The Vite proxy in `vite.config.ts` should be:
```typescript
proxy: {
  '/api': {
    target: 'http://localhost:3001',
    changeOrigin: true,
  },
}
```

And `src/utils/api/config.ts` should have:
```typescript
export const API_BASE_URL = '/api';
```

## 🔍 Common Issues & Fixes

### **Issue 1: "Failed to load resource: 500"**

**Cause**: Backend server not running or crashed

**Fix**:
```bash
pkill -9 -f "node"
sleep 3
./start-server.sh
```

### **Issue 2: "Connection refused"**

**Cause**: Backend server not running on port 3001

**Fix**:
```bash
# Start backend server
./start-server.sh

# Verify it's running
lsof -i :3001
```

### **Issue 3: "Network error" or "CORS error"**

**Cause**: Backend server not running or proxy misconfigured

**Fix**:
1. Make sure backend is running: `./start-server.sh`
2. Make sure frontend is running: `npm run dev`
3. Restart both servers
4. Hard refresh browser

### **Issue 4: "Unexpected end of JSON input"**

**Cause**: Server returning empty response or non-JSON

**Fix**:
1. Check server logs for errors
2. Test endpoints directly with curl
3. Restart server if needed

## ✅ Quick Checklist

Before reporting errors:
- [ ] Backend server is running (`./start-server.sh`)
- [ ] Frontend server is running (`npm run dev`)
- [ ] Tested endpoints with curl (all working)
- [ ] Hard refreshed browser
- [ ] Checked browser console for actual errors
- [ ] Checked Network tab for request/response

## 🎯 Expected Behavior

**Backend Terminal:**
```
🚀 Server running on http://localhost:3001
✅ Ready to accept requests!
📥 GET /api/health
📥 POST /api/auth/login
```

**Browser Console:**
- No errors
- Network tab shows requests to `/api/...`
- Status: `200 OK`
- Response: JSON

**Browser Application:**
- Homepage loads
- Carousel displays
- Login works
- Contact form works

## 🚨 Still Getting Errors?

1. **Check server logs** in terminal where `./start-server.sh` is running
2. **Check browser console** for actual error messages
3. **Check Network tab** to see what requests are being made
4. **Test endpoints directly** with curl (they're working!)
5. **Restart everything**:
   ```bash
   # Kill all
   pkill -9 -f "node"
   sleep 3
   
   # Start backend
   ./start-server.sh
   
   # In another terminal, start frontend
   npm run dev
   ```

---

**Note**: The server IS working correctly. If you're seeing errors, it's usually:
1. Server not running (start it with `./start-server.sh`)
2. Frontend not running (start it with `npm run dev`)
3. Browser cache (hard refresh)
4. Proxy issue (restart both servers)

