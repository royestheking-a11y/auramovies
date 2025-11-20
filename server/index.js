const express = require('express');
const cors = require('cors');
const { connectToDatabase, getDb, initializeCollections } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware - MUST be in correct order
app.use(cors({
  origin: true, // Allow all origins
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📥 ${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Async error wrapper - catches all async errors
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      console.error('❌ Route error:', err.message);
      console.error('Stack:', err.stack);
      if (!res.headersSent) {
        // Ensure we always send JSON
        res.setHeader('Content-Type', 'application/json');
        return res.status(err.status || 500).json({ 
          success: false, 
          message: err.message || 'Internal server error',
          error: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
      } else {
        // If headers already sent, try to end the response
        try {
          res.end();
        } catch (endError) {
          // Ignore end errors
        }
      }
    });
  };
};

// ==================== ROUTES ====================

// Simple test endpoint (no database)
app.get('/api/test', (req, res) => {
  console.log('✅ Test endpoint called');
  return res.json({ success: true, message: 'Server is working' });
});

// Health check endpoint
app.get('/api/health', asyncHandler(async (req, res) => {
  console.log('📥 Health check endpoint called');
  try {
    console.log('🔄 Getting database connection...');
    const db = await getDb();
    console.log('✅ Database connection obtained');
    
    console.log('🔄 Listing collections...');
    const collections = await db.listCollections().toArray();
    console.log(`✅ Found ${collections.length} collections`);
    
    return res.json({ 
      status: 'ok', 
      mongodb: 'connected',
      database: 'auramovies',
      collections: collections.map(c => c.name),
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Health check error:', error.message);
    console.error('Stack:', error.stack);
    throw error;
  }
}));

// Admin Authentication
app.post('/api/auth/login', asyncHandler(async (req, res) => {
  try {
    const { username, password } = req.body || {};
    
    console.log('🔐 Login attempt:', username ? 'User: ' + username : 'No username provided');
    
    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }
    
    if (username === 'auramovies' && password === 'auramovies878') {
      console.log('✅ Login successful');
      return res.json({ 
        success: true, 
        token: 'admin-authenticated',
        message: 'Login successful' 
      });
    }
    
    console.log('❌ Login failed: Invalid credentials');
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}));

// Movies endpoints
app.get('/api/movies', asyncHandler(async (req, res) => {
  try {
    console.log('📽️  Fetching movies...');
    const db = await getDb();
    const movies = await db.collection('movies').find({}).toArray();
    console.log(`✅ Found ${movies.length} movies`);
    return res.json({ success: true, movies: movies || [] });
  } catch (error) {
    console.error('Movies fetch error:', error);
    throw error;
  }
}));

app.post('/api/movies', asyncHandler(async (req, res) => {
  try {
    const movie = req.body;
    console.log('🎬 Saving movie:', movie.id || 'new', movie.title || 'untitled');
    
    if (!movie || !movie.id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Movie ID is required' 
      });
    }
    
    const db = await getDb();
    const result = await db.collection('movies').updateOne(
      { id: movie.id },
      { $set: movie },
      { upsert: true }
    );
    
    console.log(`✅ Movie saved: ${result.upsertedCount > 0 ? 'Created' : 'Updated'}`);
    return res.json({ success: true, message: 'Movie saved successfully' });
  } catch (error) {
    console.error('Movie save error:', error);
    throw error;
  }
}));

app.delete('/api/movies/:id', asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️  Deleting movie:', id);
    
    const db = await getDb();
    const result = await db.collection('movies').deleteOne({ id });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }
    
    console.log('✅ Movie deleted');
    return res.json({ success: true, message: 'Movie deleted successfully' });
  } catch (error) {
    console.error('Movie delete error:', error);
    throw error;
  }
}));

// Carousel endpoints
app.get('/api/carousel', asyncHandler(async (req, res) => {
  try {
    console.log('🎠 Fetching carousel items...');
    const db = await getDb();
    const carouselItems = await db.collection('carousel').find({}).toArray();
    console.log(`✅ Found ${carouselItems.length} carousel items`);
    return res.json({ success: true, carouselItems: carouselItems || [] });
  } catch (error) {
    console.error('Carousel fetch error:', error);
    throw error;
  }
}));

app.post('/api/carousel', asyncHandler(async (req, res) => {
  try {
    const carouselItem = req.body;
    console.log('🎠 Saving carousel item:', carouselItem.id || 'new', carouselItem.title || 'untitled');
    
    if (!carouselItem || !carouselItem.id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Carousel item ID is required' 
      });
    }
    
    const db = await getDb();
    const result = await db.collection('carousel').updateOne(
      { id: carouselItem.id },
      { $set: carouselItem },
      { upsert: true }
    );
    
    console.log(`✅ Carousel item saved: ${result.upsertedCount > 0 ? 'Created' : 'Updated'}`);
    return res.json({ success: true, message: 'Carousel item saved successfully' });
  } catch (error) {
    console.error('Carousel save error:', error);
    throw error;
  }
}));

app.delete('/api/carousel/:id', asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️  Deleting carousel item:', id);
    
    const db = await getDb();
    const result = await db.collection('carousel').deleteOne({ id });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Carousel item not found' });
    }
    
    console.log('✅ Carousel item deleted');
    return res.json({ success: true, message: 'Carousel item deleted successfully' });
  } catch (error) {
    console.error('Carousel delete error:', error);
    throw error;
  }
}));

// Messages endpoints
app.post('/api/messages', asyncHandler(async (req, res) => {
  try {
    const message = req.body;
    console.log('📧 Saving message from:', message.name || 'Unknown', message.email || 'No email');
    
    if (!message || !message.name || !message.email || !message.message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and message are required' 
      });
    }
    
    const db = await getDb();
    const messageData = {
      ...message,
      id: `msg:${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    const result = await db.collection('messages').insertOne(messageData);
    console.log('✅ Message saved:', result.insertedId);
    return res.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Message save error:', error);
    throw error;
  }
}));

app.get('/api/messages', asyncHandler(async (req, res) => {
  try {
    console.log('📬 Fetching messages...');
    const db = await getDb();
    const messages = await db.collection('messages')
      .find({})
      .sort({ timestamp: -1 })
      .toArray();
    
    console.log(`✅ Found ${messages.length} messages`);
    return res.json({ success: true, messages: messages || [] });
  } catch (error) {
    console.error('Messages fetch error:', error);
    throw error;
  }
}));

app.put('/api/messages/:id/read', asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    console.log('✉️  Marking message as read:', id);
    
    const db = await getDb();
    const result = await db.collection('messages').updateOne(
      { id },
      { $set: { read: true } }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    console.log('✅ Message marked as read');
    return res.json({ success: true, message: 'Message marked as read' });
  } catch (error) {
    console.error('Message update error:', error);
    throw error;
  }
}));

app.delete('/api/messages/:id', asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🗑️  Deleting message:', id);
    
    const db = await getDb();
    const result = await db.collection('messages').deleteOne({ id });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    
    console.log('✅ Message deleted');
    return res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Message delete error:', error);
    throw error;
  }
}));

// 404 handler for API routes
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`❌ 404: ${req.method} ${req.path}`);
    return res.status(404).json({ 
      success: false, 
      message: `API route ${req.method} ${req.path} not found` 
    });
  }
  next();
});

// Global error handler - MUST be last
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  console.error('Stack:', err.stack);
  if (!res.headersSent) {
    // Ensure we always send JSON
    res.setHeader('Content-Type', 'application/json');
    res.status(err.status || 500).json({
      success: false,
      message: err.message || 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  } else {
    // If headers already sent, try to end the response gracefully
    try {
      res.end();
    } catch (endError) {
      // Ignore end errors
    }
  }
});

// Initialize database connection (for Vercel serverless)
let dbInitialized = false;

async function initializeDatabase() {
  if (!dbInitialized) {
    try {
      console.log('🔄 Initializing database connection...');
      await connectToDatabase();
      await initializeCollections();
      dbInitialized = true;
      console.log('✅ Database initialized');
    } catch (error) {
      console.error('❌ Database initialization error:', error);
      throw error;
    }
  }
}

// For Vercel serverless, export the app handler
if (process.env.VERCEL || process.env.VERCEL_ENV) {
  // Vercel serverless function
  module.exports = async (req, res) => {
    try {
      await initializeDatabase();
      return app(req, res);
    } catch (error) {
      console.error('❌ Serverless function error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  };
} else {
  // Local development server
  async function startServer() {
    try {
      console.log('🔄 Initializing server...');
      await connectToDatabase();
      console.log('✅ MongoDB connected');
      
      await initializeCollections();
      console.log('✅ Collections initialized');
      
      const server = app.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
        console.log('✅ Ready to accept requests!\n');
      });
      
      // Add error handler for server
      server.on('error', (error) => {
        console.error('❌ Server error:', error);
        if (error.code === 'EADDRINUSE') {
          console.error(`❌ Port ${PORT} is already in use`);
          process.exit(1);
        }
      });
      
      // Add connection handler
      server.on('connection', (socket) => {
        console.log(`📡 New connection from ${socket.remoteAddress}`);
        socket.on('error', (err) => {
          console.error('❌ Socket error:', err);
        });
      });
    } catch (error) {
      console.error('❌ Failed to start server:', error);
      console.error('Stack:', error.stack);
      process.exit(1);
    }
  }

  startServer();
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  const { closeDatabase } = require('./config/database');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Shutting down server...');
  const { closeDatabase } = require('./config/database');
  await closeDatabase();
  process.exit(0);
});
