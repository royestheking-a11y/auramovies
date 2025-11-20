const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://mizanurrahmanedgee_db_user:fuExrexvAXyF5Nr3@auramovies.dqwogqw.mongodb.net/auramovies?appName=auramovies';
const DB_NAME = 'auramovies';

let client;
let db;
let isConnecting = false;
let connectionPromise = null;

async function connectToDatabase() {
  // If already connected, return existing connection
  if (client && db) {
    return { client, db };
  }

  // If already connecting, wait for that connection
  if (isConnecting && connectionPromise) {
    return connectionPromise;
  }

  // Start new connection
  isConnecting = true;
  connectionPromise = (async () => {
    try {
      console.log('🔄 Connecting to MongoDB...');
      client = new MongoClient(MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      });
      
      await client.connect();
      db = client.db(DB_NAME);
      
      // Verify connection by listing collections
      const collections = await db.listCollections().toArray();
      console.log('✅ Connected to MongoDB successfully!');
      console.log(`📊 Database: ${DB_NAME}`);
      console.log(`📁 Collections: ${collections.length > 0 ? collections.map(c => c.name).join(', ') : 'none (will be created automatically)'}`);
      
      isConnecting = false;
      return { client, db };
    } catch (error) {
      isConnecting = false;
      connectionPromise = null;
      console.error('❌ MongoDB connection error:', error.message);
      throw error;
    }
  })();

  return connectionPromise;
}

async function closeDatabase() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('✅ MongoDB connection closed');
  }
}

async function getDb() {
  try {
    // Always ensure connection is active
    if (!client || !db) {
      await connectToDatabase();
    }
    
    if (!db) {
      throw new Error('Database connection failed: db is null');
    }
    
    return db;
  } catch (error) {
    console.error('❌ getDb error:', error.message);
    console.error('Stack:', error.stack);
    
    // Try to reconnect once if connection fails
    if (!client || !db) {
      try {
        console.log('⚠️  Attempting to reconnect to database...');
        if (client) {
          try {
            await client.close();
          } catch (closeError) {
            // Ignore close errors
          }
        }
        client = null;
        db = null;
        isConnecting = false;
        connectionPromise = null;
        
        await connectToDatabase();
        
        if (!db) {
          throw new Error('Database reconnection failed: db is still null');
        }
        
        console.log('✅ Database reconnected successfully');
        return db;
      } catch (reconnectError) {
        console.error('❌ Reconnection failed:', reconnectError.message);
        throw new Error('Database connection failed: ' + reconnectError.message);
      }
    }
    
    throw error;
  }
}

// Initialize collections explicitly
async function initializeCollections() {
  try {
    const database = await getDb();
    
    // Create collections if they don't exist
    const collections = ['movies', 'carousel', 'messages'];
    
    for (const collectionName of collections) {
      try {
        const collectionsList = await database.listCollections({ name: collectionName }).toArray();
        if (collectionsList.length === 0) {
          // Create collection with validation
          await database.createCollection(collectionName);
          console.log(`✅ Created collection: ${collectionName}`);
        } else {
          console.log(`✓ Collection exists: ${collectionName}`);
        }
      } catch (err) {
        // Collection might already exist, that's okay
        if (err.code !== 48) { // 48 = namespace exists
          console.error(`⚠️  Error checking collection ${collectionName}:`, err.message);
        }
      }
    }
    
    // Create indexes for better performance
    try {
      await database.collection('movies').createIndex({ id: 1 }, { unique: true });
      await database.collection('carousel').createIndex({ id: 1 }, { unique: true });
      await database.collection('messages').createIndex({ id: 1 }, { unique: true });
      await database.collection('messages').createIndex({ timestamp: -1 });
      console.log('✅ Indexes created');
    } catch (err) {
      // Indexes might already exist, that's okay
      console.log('ℹ️  Indexes already exist or will be created on first insert');
    }
    
  } catch (error) {
    console.error('❌ Error initializing collections:', error.message);
    throw error;
  }
}

module.exports = {
  connectToDatabase,
  closeDatabase,
  getDb,
  initializeCollections
};

