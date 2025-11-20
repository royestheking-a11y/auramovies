# Testing the MongoDB Backend

## Server Status Check

The server should be running on `http://localhost:3001`. To verify:

```bash
# Check if server is running
ps aux | grep "node server/index.js"

# Check server logs
tail -f /tmp/auramovies-server.log
```

## Manual Testing Commands

### 1. Health Check
```bash
curl http://localhost:3001/api/health
```

### 2. Admin Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"auramovies","password":"auramovies878"}'
```

### 3. Get All Movies
```bash
curl http://localhost:3001/api/movies
```

### 4. Add a Test Movie
```bash
curl -X POST http://localhost:3001/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "test-movie-1",
    "title": "Test Movie",
    "year": "2025",
    "rating": 8.5,
    "description": "This is a test movie",
    "image": "https://example.com/image.jpg",
    "genres": ["Action", "Drama"],
    "category": "Bollywood"
  }'
```

### 5. Get All Carousel Items
```bash
curl http://localhost:3001/api/carousel
```

### 6. Send a Test Message
```bash
curl -X POST http://localhost:3001/api/messages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

## If Server Won't Start

1. **Kill existing server:**
   ```bash
   pkill -f "node server/index.js"
   ```

2. **Start server manually:**
   ```bash
   node server/index.js
   ```

3. **Check MongoDB connection:**
   - Verify connection string in `server/config/database.js`
   - Test connection directly with MongoDB client
   - Check MongoDB Atlas IP whitelist

## Common Issues

### Server starts but endpoints don't work
- Check if port 3001 is already in use
- Verify MongoDB connection is successful
- Check server logs for errors

### MongoDB connection fails
- Verify connection string is correct
- Check internet connection
- Verify MongoDB Atlas IP whitelist includes your IP
- Check MongoDB credentials

### Collections not created
- MongoDB creates collections automatically on first insert
- Test by adding a movie or message
- Collections will appear in MongoDB Atlas dashboard after first data insertion

