require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/users');
const contactRoutes = require('./routes/contacts');
const chatRoutes = require('./routes/chats');
const messageRoutes = require('./routes/messages');
const groupRoutes = require('./routes/groups');
const uploadRoutes = require('./routes/upload');
const aiRoutes = require('./routes/ai');
const searchRoutes = require('./routes/search');
const callRoutes = require('./routes/calls');

const User = require('./models/User');
const Chat = require('./models/Chat');
const Message = require('./models/Message');
const Call = require('./models/Call');

const app = express();
const server = http.createServer(app);

// CORS configuration - Allow all origins for production
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, or same-origin)
    if (!origin) return callback(null, true);
    // Allow all origins in production (you can restrict this later)
    callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Range', 'X-Content-Range']
};
app.use(cors(corsOptions));
// Log all requests
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`, req.body ? JSON.stringify(req.body).substring(0, 100) : '');
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/19de1faf-0c8e-405e-a9bb-8ec68df77bfb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'server.js:32',message:'Incoming request',data:{method:req.method,path:req.path,origin:req.headers.origin,host:req.headers.host,userAgent:req.headers['user-agent']?.substring(0,100)},timestamp:Date.now(),sessionId:'debug-session',runId:'deployment-debug',hypothesisId:'C,D'})}).catch(()=>{});
  // #endregion
  next();
});
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve locally stored uploads (dev fallback when Cloudinary isn't configured)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'ChatPal Backend API', 
    status: 'running', 
    timestamp: new Date().toISOString(),
    endpoints: {
      api: '/api',
      health: '/health',
      diagnostic: '/api/diagnostic',
      testMongo: '/api/test-mongo'
    }
  });
});

// Database connection state helper (defined early for use in health check)
const checkDbConnection = () => {
  const state = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  return {
    connected: state === 1,
    state: states[state] || 'unknown',
    readyState: state
  };
};

app.get('/health', (req, res) => {
  const dbStatus = checkDbConnection();
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    database: {
      connected: dbStatus.connected,
      state: dbStatus.state
    },
    environment: {
      nodeEnv: process.env.NODE_ENV || 'not set',
      hasMongoUri: !!process.env.MONGO_URI,
      hasJwtSecret: !!process.env.JWT_SECRET
    }
  });
});

// Diagnostic endpoint for troubleshooting
app.get('/api/diagnostic', (req, res) => {
  const dbStatus = checkDbConnection();
  const mongoose = require('mongoose');
  
  // Extract connection info (without exposing full URI)
  const mongoUri = process.env.MONGO_URI || '';
  const uriInfo = mongoUri ? {
    hasUri: true,
    length: mongoUri.length,
    startsWithMongo: mongoUri.startsWith('mongodb'),
    hasUsername: mongoUri.includes('://') && mongoUri.split('://')[1]?.includes('@'),
    hasPassword: mongoUri.includes('@') && mongoUri.split('@')[0]?.includes(':'),
    hasCluster: mongoUri.includes('.mongodb.net'),
    hasDatabase: mongoUri.includes('/') && mongoUri.split('/').length > 3,
    // Show first 30 chars and last 20 chars (safe to show)
    preview: mongoUri.substring(0, 30) + '...' + mongoUri.substring(mongoUri.length - 20)
  } : {
    hasUri: false
  };
  
  res.json({
    success: true,
    timestamp: new Date().toISOString(),
    database: {
      connected: dbStatus.connected,
      readyState: dbStatus.readyState,
      state: dbStatus.state,
      hasConnection: mongoose.connection.readyState === 1,
      connectionError: mongoose.connection.readyState === 0 ? 'Not connected' : null
    },
    environment: {
      nodeEnv: process.env.NODE_ENV || 'not set',
      mongoUri: uriInfo,
      hasJwtSecret: !!process.env.JWT_SECRET,
      jwtSecretLength: process.env.JWT_SECRET?.length || 0,
      port: process.env.PORT || 5000
    },
    server: {
      uptime: process.uptime(),
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
      }
    },
    troubleshooting: {
      checkMongoUri: !mongoUri ? '❌ MONGO_URI not set' : 
                    !uriInfo.hasUsername ? '⚠️ MONGO_URI missing username' :
                    !uriInfo.hasPassword ? '⚠️ MONGO_URI missing password' :
                    !uriInfo.hasCluster ? '⚠️ MONGO_URI missing cluster address' :
                    !uriInfo.hasDatabase ? '⚠️ MONGO_URI missing database name' :
                    '✅ MONGO_URI format looks correct',
      checkConnection: dbStatus.connected ? '✅ Database connected' :
                       '❌ Database not connected - check MONGO_URI credentials'
    }
  });
});

// Test MongoDB connection endpoint (for debugging)
app.get('/api/test-mongo', async (req, res) => {
  const mongoose = require('mongoose');
  
  if (!process.env.MONGO_URI) {
    return res.status(500).json({
      success: false,
      message: 'MONGO_URI not set in environment variables',
      fix: 'Set MONGO_URI in Render Dashboard → Environment tab'
    });
  }
  
  try {
    // Try to connect
    const testConnection = await mongoose.createConnection(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    
    // Test a simple operation
    await testConnection.db.admin().ping();
    
    await testConnection.close();
    
    res.json({
      success: true,
      message: 'MongoDB connection test successful!',
      details: 'Connection string is correct and database is accessible'
    });
  } catch (err) {
    const isAuthError = err.message?.toLowerCase().includes('auth required') || 
                       err.message?.toLowerCase().includes('authentication failed') ||
                       err.code === 8000;
    
    res.status(500).json({
      success: false,
      message: 'MongoDB connection test failed',
      error: err.message,
      errorCode: err.code,
      isAuthError: isAuthError,
      fix: isAuthError ? 
        'Authentication failed. Check username/password in MONGO_URI. See MONGODB_AUTH_ERROR_FIX.md' :
        'Check MONGO_URI format and MongoDB Atlas Network Access settings'
    });
  }
});

// Simple test endpoint
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// API test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!', timestamp: new Date().toISOString() });
});

// Auth test endpoint
app.get('/api/auth/test', (req, res) => {
  res.json({ message: 'Auth API is working!', timestamp: new Date().toISOString() });
});

// API info endpoint - handle both /api and /api/
// Use a single route that handles both cases
const apiInfoHandler = (req, res) => {
  res.json({
    message: 'ChatPal API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      contacts: '/api/contacts',
      chats: '/api/chats',
      messages: '/api/messages',
      groups: '/api/groups',
      upload: '/api/upload',
      ai: '/api/ai',
      search: '/api/search',
      calls: '/api/calls',
      health: '/api/health',
      diagnostic: '/api/diagnostic',
      testMongo: '/api/test-mongo'
    }
  });
};

// Register for both /api and /api/ (must be before app.use('/api', ...))
app.get('/api', apiInfoHandler);
app.get('/api/', apiInfoHandler);

// Ensure root path is explicitly handled before any middleware
app.get('/', (req, res) => {
  res.json({ 
    message: 'ChatPal Backend API', 
    status: 'running', 
    timestamp: new Date().toISOString(),
    endpoints: {
      api: '/api',
      health: '/health',
      diagnostic: '/api/diagnostic',
      testMongo: '/api/test-mongo'
    }
  });
});

// checkDbConnection is already defined above for health check

// Middleware to check DB connection before handling requests
const dbCheckMiddleware = (req, res, next) => {
  try {
    const dbStatus = checkDbConnection();
    if (!dbStatus.connected) {
      // #region agent log
      const fs = require('fs');
      const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
      try {
        const logEntry = JSON.stringify({location:'server.js:dbCheckMiddleware',message:'DB not connected during request',data:{readyState:dbStatus.readyState,state:dbStatus.state,path:req.path || req.url,method:req.method},timestamp:Date.now(),sessionId:'debug-session',runId:'mongodb-debug',hypothesisId:'C'})+'\n';
        fs.appendFileSync(logPath, logEntry);
      } catch(e){}
      // #endregion
      return res.status(503).json({
        success: false,
        message: 'Database connection not available. Please try again in a moment.',
        error: 'DATABASE_NOT_CONNECTED',
        dbState: dbStatus.state
      });
    }
    next();
  } catch (err) {
    // If dbCheckMiddleware itself throws an error, log it and continue
    console.error('Error in dbCheckMiddleware:', err);
    // #region agent log
    const fs = require('fs');
    const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({location:'server.js:dbCheckMiddleware:error',message:'dbCheckMiddleware error',data:{error:err.message,stack:err.stack?.substring(0,200)},timestamp:Date.now(),sessionId:'debug-session',runId:'internal-server-error',hypothesisId:'D'})+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    next(err); // Pass error to global error handler
  }
};

// Apply DB check to all API routes except health/diagnostic/test endpoints
app.use('/api', (req, res, next) => {
  // Skip DB check for health/test/diagnostic endpoints
  const path = req.path || req.url;
  if (path === '/health' || path === '/test' || path === '/auth/test' || path === '/diagnostic' || 
      path.startsWith('/health') || path.startsWith('/test') || path.startsWith('/diagnostic')) {
    return next();
  }
  
  // Wrap dbCheckMiddleware in try-catch to prevent it from causing unhandled errors
  try {
    return dbCheckMiddleware(req, res, next);
  } catch (err) {
    console.error('Error in DB check middleware:', err);
    return next(err);
  }
});

// Add error handling wrapper for all route handlers
const wrapAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/chats', chatRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/calls', callRoutes);

// 404 handler for API routes (must be after all API routes)
// This catches any /api/* routes that weren't matched by previous handlers
app.use('/api', (req, res, next) => {
  const originalUrl = (req.originalUrl || req.url || '').trim();
  
  // CRITICAL: Only handle paths that actually start with /api
  // Skip root path / completely - it should never reach here
  if (!originalUrl.startsWith('/api') && originalUrl !== '/api' && originalUrl !== '/api/') {
    return next(); // Let other handlers deal with it
  }
  
  // When using app.use('/api', ...), Express strips /api from req.path
  // So for /api/, req.path becomes '/'
  // For /api, req.path becomes ''
  // For /api/something, req.path becomes '/something'
  const path = (req.path || '').trim();
  const baseUrl = req.baseUrl || '';
  
  // Check if this is a request to /api or /api/ (root API endpoint)
  const isRootApi = 
    originalUrl === '/api' || 
    originalUrl === '/api/' ||
    (originalUrl.startsWith('/api') && (path === '/' || path === ''));
  
  if (isRootApi) {
    return res.json({
      message: 'ChatPal API',
      version: '1.0.0',
      endpoints: {
        auth: '/api/auth',
        users: '/api/users',
        contacts: '/api/contacts',
        chats: '/api/chats',
        messages: '/api/messages',
        groups: '/api/groups',
        upload: '/api/upload',
        ai: '/api/ai',
        search: '/api/search',
        calls: '/api/calls',
        health: '/api/health',
        diagnostic: '/api/diagnostic',
        testMongo: '/api/test-mongo'
      }
    });
  }
  
  // Otherwise, it's a 404
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${originalUrl || path || req.url}`,
    debug: {
      path: path,
      originalUrl: originalUrl,
      url: req.url,
      baseUrl: baseUrl
    },
    availableEndpoints: [
      'GET /api',
      'GET /api/',
      'GET /api/health',
      'GET /api/diagnostic',
      'GET /api/test-mongo',
      'POST /api/auth/login',
      'POST /api/auth/register'
    ]
  });
});

// Catch-all for any other path (must be last)
// Note: Root path / is already handled above, so this won't catch it
app.use((req, res) => {
  const path = req.path || req.url || '';
  const originalUrl = req.originalUrl || req.url || '';
  
  // Safety check: if somehow root path reaches here, handle it
  if (path === '/' || path === '' || originalUrl === '/') {
    return res.json({ 
      message: 'ChatPal Backend API', 
      status: 'running', 
      timestamp: new Date().toISOString(),
      endpoints: {
        api: '/api',
        health: '/health',
        diagnostic: '/api/diagnostic',
        testMongo: '/api/test-mongo'
      }
    });
  }
  
  // If it's an /api path, it should have been caught by the /api 404 handler
  if (path.startsWith('/api') || originalUrl.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      message: `API endpoint not found: ${req.method} ${originalUrl || path}`,
      availableEndpoints: [
        'GET /api',
        'GET /api/health',
        'GET /api/diagnostic',
        'GET /api/test-mongo',
        'POST /api/auth/login',
        'POST /api/auth/register'
      ]
    });
  }
  
  res.status(404).json({
    success: false,
    message: `Endpoint not found: ${req.method} ${originalUrl || path}`,
    availableEndpoints: [
      'GET /',
      'GET /health',
      'GET /api',
      'GET /api/diagnostic'
    ]
  });
});

// Global error handler middleware (MUST be last)
app.use((err, req, res, next) => {
  // Don't send response if headers already sent
  if (res.headersSent) {
    return next(err);
  }
  
  console.error('❌ Global Error Handler:', err.message);
  console.error('Error type:', err.constructor.name);
  console.error('Error code:', err.code);
  console.error('Stack:', err.stack);
  console.error('Request path:', req.path || req.url);
  console.error('Request method:', req.method);
  console.error('Request body:', JSON.stringify(req.body || {}).substring(0, 200));
  
  // #region agent log
  const fs = require('fs');
  const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
  try {
    const logEntry = JSON.stringify({
      location:'server.js:globalErrorHandler',
      message:'Global error handler triggered',
      data:{
        message:err.message,
        name:err.name,
        type:err.constructor.name,
        status:err.status,
        code:err.code,
        path:req.path || req.url,
        method:req.method,
        origin:req.headers.origin,
        body:JSON.stringify(req.body || {}).substring(0,200),
        stack:err.stack?.substring(0,500)
      },
      timestamp:Date.now(),
      sessionId:'debug-session',
      runId:'internal-server-error',
      hypothesisId:'A,B,C,D'
    })+'\n';
    fs.appendFileSync(logPath, logEntry);
  } catch(e){
    console.error('Failed to write error log:', e);
  }
  // #endregion
  
  // Determine status code
  const statusCode = err.status || err.statusCode || 500;
  
  // Return error response
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    error: err.name || 'Error',
    ...(process.env.NODE_ENV !== 'production' && { 
      stack: err.stack,
      code: err.code,
      type: err.constructor.name
    })
  });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Promise Rejection:', err);
  const fs = require('fs');
  const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
  try {
    const logEntry = JSON.stringify({
      location:'server.js:unhandledRejection',
      message:'Unhandled promise rejection',
      data:{
        message:err.message,
        name:err.name,
        stack:err.stack?.substring(0,500)
      },
      timestamp:Date.now(),
      sessionId:'debug-session',
      runId:'internal-server-error',
      hypothesisId:'D'
    })+'\n';
    fs.appendFileSync(logPath, logEntry);
  } catch(e){}
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  const fs = require('fs');
  const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
  try {
    const logEntry = JSON.stringify({
      location:'server.js:uncaughtException',
      message:'Uncaught exception',
      data:{
        message:err.message,
        name:err.name,
        stack:err.stack?.substring(0,500)
      },
      timestamp:Date.now(),
      sessionId:'debug-session',
      runId:'internal-server-error',
      hypothesisId:'D'
    })+'\n';
    fs.appendFileSync(logPath, logEntry);
  } catch(e){}
  // Don't exit in production, let the process manager handle it
  if (process.env.NODE_ENV !== 'production') {
    process.exit(1);
  }
});

// Debug: Log registered upload routes
console.log('📋 Upload routes registered:');
console.log('  POST /api/upload/profile-picture');
console.log('  POST /api/upload/');
console.log('  GET  /api/upload/test');

// MongoDB connection setup
let dbConnected = false;
const initDatabase = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    // #region agent log
    const fs = require('fs');
    const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({location:'server.js:153',message:'Database init started',data:{hasMongoUri:!!MONGO_URI,mongoUriLength:MONGO_URI?.length||0,mongoUriPrefix:MONGO_URI?.substring(0,20)||'none',nodeEnv:process.env.NODE_ENV},timestamp:Date.now(),sessionId:'debug-session',runId:'mongodb-debug',hypothesisId:'A,B,C'})+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    
    if (MONGO_URI && MONGO_URI.trim()) {
      // Use MongoDB Atlas (cloud) if URI is provided
      console.log('Connecting to MongoDB Atlas...');
      // #region agent log
      try {
        const logEntry = JSON.stringify({location:'server.js:157',message:'Attempting MongoDB Atlas connection',data:{uriPrefix:MONGO_URI.substring(0,30)+'...'},timestamp:Date.now(),sessionId:'debug-session',runId:'mongodb-debug',hypothesisId:'A'})+'\n';
        fs.appendFileSync(logPath, logEntry);
      } catch(e){}
      // #endregion
      
      // Increased timeouts for production (especially for Render free tier)
      await mongoose.connect(MONGO_URI, { 
        serverSelectionTimeoutMS: 60000, // 60 seconds - increased for slow networks
        socketTimeoutMS: 120000, // 120 seconds - prevents timeout during queries
        connectTimeoutMS: 60000, // 60 seconds
        maxPoolSize: 10,
        minPoolSize: 2, // Keep some connections alive
        retryWrites: true,
        w: 'majority',
        // Keep connection alive to avoid timeouts
        keepAlive: true,
        keepAliveInitialDelay: 10000,
        // Reduce buffering timeout for queries
        bufferCommands: false, // Disable buffering - throw immediately if no connection
        // Better reconnection strategy
        autoCreate: true,
        autoIndex: true
      });
      dbConnected = true;
      console.log('✅ MongoDB Atlas connected');
      // #region agent log
      try {
        const logEntry = JSON.stringify({location:'server.js:170',message:'MongoDB Atlas connected successfully',data:{readyState:mongoose.connection.readyState,host:mongoose.connection.host},timestamp:Date.now(),sessionId:'debug-session',runId:'mongodb-debug',hypothesisId:'A'})+'\n';
        fs.appendFileSync(logPath, logEntry);
      } catch(e){}
      // #endregion
    } else {
      // Use in-memory MongoDB for development (default)
      console.log('⚠️ MONGO_URI not set - attempting in-memory MongoDB (will fail in production)');
      // #region agent log
      try {
        const logEntry = JSON.stringify({location:'server.js:175',message:'MONGO_URI not set, using in-memory',data:{nodeEnv:process.env.NODE_ENV},timestamp:Date.now(),sessionId:'debug-session',runId:'mongodb-debug',hypothesisId:'B'})+'\n';
        fs.appendFileSync(logPath, logEntry);
      } catch(e){}
      // #endregion
      
      // In production, don't try in-memory - it will fail
      if (process.env.NODE_ENV === 'production') {
        throw new Error('MONGO_URI environment variable is required in production. Please set it in Render dashboard.');
      }
      
      const { MongoMemoryServer } = require('mongodb-memory-server');
      
      // Create in-memory server with timeout
      const mongoServer = await MongoMemoryServer.create({
        instance: {
          port: undefined, // Use random port
        },
      });
      
      const mongoUri = mongoServer.getUri();
      console.log('MongoDB URI created, connecting...');
      
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      
      dbConnected = true;
      console.log('✅ In-memory MongoDB connected (development mode)');
      console.log('⚠️  NOTE: Data will be lost if the server restarts!');
      console.log('💡 To persist data, set MONGO_URI env var with MongoDB Atlas connection string');
    }
  } catch (err) {
    console.error('❌ Database connection error:', err.message);
    console.error('Error code:', err.code);
    console.error('Error name:', err.name);
    console.error('Full error:', err);
    
    // Check for specific MongoDB authentication errors
    const isAuthError = err.message?.toLowerCase().includes('auth required') || 
                       err.message?.toLowerCase().includes('authentication failed') ||
                       err.code === 8000 || // MongoDB authentication error code
                       err.codeName === 'AuthenticationFailed';
    
    if (isAuthError) {
      console.error('\n❌ MONGODB AUTHENTICATION ERROR DETECTED!');
      console.error('This usually means:');
      console.error('  1. Username or password in MONGO_URI is incorrect');
      console.error('  2. Database user was deleted or password was changed');
      console.error('  3. Database user doesn\'t have proper permissions');
      console.error('\n💡 How to fix:');
      console.error('  1. Go to MongoDB Atlas → Database Access');
      console.error('  2. Check your database user exists');
      console.error('  3. Reset the password if needed');
      console.error('  4. Update MONGO_URI in Render with correct credentials');
      console.error('  5. Make sure username/password are URL-encoded if they contain special characters');
    }
    
    // #region agent log
    try {
      const logEntry = JSON.stringify({
        location:'server.js:database:connection:error',
        message:'Database connection failed',
        data:{
          message:err.message,
          code:err.code,
          codeName:err.codeName,
          name:err.name,
          isAuthError:isAuthError,
          correlationID:err.message?.match(/correlationID\s*=\s*([a-f0-9]+)/i)?.[1],
          stack:err.stack?.substring(0,300),
          hasMongoUri:!!process.env.MONGO_URI,
          mongoUriPrefix:process.env.MONGO_URI?.substring(0,30) || 'not set'
        },
        timestamp:Date.now(),
        sessionId:'debug-session',
        runId:'mongodb-auth-error',
        hypothesisId:'A'
      })+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    
    console.warn('⚠️ WARNING: Running without persistent database. Restart to reset data.');
    // In production, fail fast if DB connection fails
    if (process.env.NODE_ENV === 'production') {
      console.error('❌ CRITICAL: Cannot run in production without database. Exiting...');
      process.exit(1);
    }
    // Continue running anyway in development - the app will work with Mongoose stubs
  }
};

const io = new Server(server, { 
  cors: { 
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: false
  } 
});

// Export io instance for use in controllers
const socketService = require('./services/socket');
socketService.setIO(io);

const onlineUsers = new Map();

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next();
  try {
    const jwt = require('jsonwebtoken');
    const p = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    socket.user = p;
  } catch (err) { /* ignore */ }
  next();
});

io.on('connection', async (socket) => {
  console.log('socket connected', socket.id, socket.user?.id);
  if (socket.user?.id) {
    const u = socket.user.id;
    const arr = onlineUsers.get(u) || [];
    arr.push(socket.id);
    onlineUsers.set(u, arr);
    
    // Update user online status in database
    await User.findByIdAndUpdate(u, { 
      isOnline: true, 
      lastSeen: new Date() 
    }).catch(err => console.error('Error updating online status:', err));
    
    io.emit('user_online', { userId: u });
  }

  socket.on('join_chat', ({ chatId }) => { socket.join(chatId); });

  socket.on('send_message', async (payload) => {
    try {
      const msg = new Message({
        chat: payload.chatId,
        from: payload.from,
        to: payload.to,
        type: payload.type || 'text',
        content: payload.content,
        replyTo: payload.replyTo || null,
      });
      await msg.save();
      await Chat.findByIdAndUpdate(payload.chatId, { $push: { messages: msg._id }, lastMessage: msg.content, updatedAt: new Date() });
      io.to(payload.chatId).emit('receive_message', msg);
      if (payload.to) {
        const sockets = onlineUsers.get(payload.to.toString()) || [];
        sockets.forEach(sid => io.to(sid).emit('message_delivered', { messageId: msg._id }));
      }
    } catch (err) { console.error('send_message error', err); }
  });

  socket.on('typing', ({ chatId, from }) => { socket.to(chatId).emit('user_typing', { chatId, from }); });
  socket.on('stop_typing', ({ chatId, from }) => { socket.to(chatId).emit('user_stop_typing', { chatId, from }); });

  socket.on('message_read', async ({ messageId, userId }) => {
    try {
      await Message.findByIdAndUpdate(messageId, { $addToSet: { readBy: userId } });
      io.emit('message_read', { messageId, userId });
    } catch (err) { console.error(err); }
  });

  socket.on('react_message', async ({ messageId, chatId, reaction, userId }) => {
    try {
      const msg = await Message.findById(messageId);
      if (!msg) {
        return console.error('Message not found for reaction');
      }
      if (!msg.reactions) msg.reactions = [];
      
      // Remove existing reaction from this user
      msg.reactions = msg.reactions.filter(
        r => r.user && r.user.toString() !== userId?.toString()
      );
      
      // Add new reaction
      if (reaction && userId) {
        msg.reactions.push({ user: userId, emoji: reaction });
      }
      
      await msg.save();
      await msg.populate('reactions.user', 'fullName name username');
      
      // Count reactions by emoji
      const reactionCounts = {};
      msg.reactions.forEach(r => {
        if (r.emoji) {
          reactionCounts[r.emoji] = (reactionCounts[r.emoji] || 0) + 1;
        }
      });
      
      io.to(chatId).emit('message_reacted', { 
        messageId, 
        reactions: msg.reactions,
        reactionCounts
      });
    } catch (err) { console.error('react error', err); }
  });

  socket.on('edit_message', async ({ messageId, chatId, content }) => {
    try {
      const msg = await Message.findByIdAndUpdate(
        messageId,
        { content, edited: true, updatedAt: new Date() },
        { new: true }
      );
      io.to(chatId).emit('message_edited', msg);
    } catch (err) { console.error('edit error', err); }
  });

  socket.on('delete_message', async ({ messageId, chatId }) => {
    try {
      await Message.findByIdAndUpdate(messageId, { deleted: true, content: '[deleted]' });
      io.to(chatId).emit('message_deleted', { messageId });
    } catch (err) { console.error('delete error', err); }
  });

  // ==================== CALL EVENTS ====================
  socket.on('initiate_call', async ({ callerId, recipientId, callType }) => {
    try {
      const recipientSockets = onlineUsers.get(recipientId) || [];
      const callData = {
        callId: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        callerId,
        recipientId,
        callType, // 'audio' or 'video'
        initiatedAt: new Date(),
      };
      
      // Send incoming call to recipient
      recipientSockets.forEach(socketId => {
        io.to(socketId).emit('incoming_call', callData);
      });
    } catch (err) { console.error('initiate_call error', err); }
  });

  socket.on('accept_call', ({ callId, callerId, recipientId }) => {
    try {
      const callerSockets = onlineUsers.get(callerId) || [];
      callerSockets.forEach(socketId => {
        io.to(socketId).emit('call_accepted', { callId, recipientId });
      });
    } catch (err) { console.error('accept_call error', err); }
  });

  socket.on('decline_call', ({ callId, callerId, recipientId }) => {
    try {
      const callerSockets = onlineUsers.get(callerId) || [];
      callerSockets.forEach(socketId => {
        io.to(socketId).emit('call_declined', { callId, recipientId });
      });
    } catch (err) { console.error('decline_call error', err); }
  });

  socket.on('end_call', ({ callId, callerId, recipientId, duration }) => {
    try {
      const recipientSockets = onlineUsers.get(recipientId) || [];
      const callerSockets = onlineUsers.get(callerId) || [];
      
      const callEndData = { callId, duration };
      recipientSockets.forEach(socketId => {
        io.to(socketId).emit('call_ended', callEndData);
      });
      callerSockets.forEach(socketId => {
        io.to(socketId).emit('call_ended', callEndData);
      });
    } catch (err) { console.error('end_call error', err); }
  });

  // WebRTC signaling
  socket.on('send_offer', ({ to, offer }) => {
    try {
      const recipientSockets = onlineUsers.get(to) || [];
      recipientSockets.forEach(socketId => {
        io.to(socketId).emit('receive_offer', { from: socket.user?.id, offer });
      });
    } catch (err) { console.error('send_offer error', err); }
  });

  socket.on('send_answer', ({ to, answer }) => {
    try {
      const recipientSockets = onlineUsers.get(to) || [];
      recipientSockets.forEach(socketId => {
        io.to(socketId).emit('receive_answer', { from: socket.user?.id, answer });
      });
    } catch (err) { console.error('send_answer error', err); }
  });

  socket.on('send_ice_candidate', ({ to, candidate }) => {
    try {
      const recipientSockets = onlineUsers.get(to) || [];
      recipientSockets.forEach(socketId => {
        io.to(socketId).emit('receive_ice_candidate', { from: socket.user?.id, candidate });
      });
    } catch (err) { console.error('send_ice_candidate error', err); }
  });

  socket.on('disconnect', async () => {
    console.log('socket disconnect', socket.id);
    if (socket.user?.id) {
      const u = socket.user.id;
      const arr = (onlineUsers.get(u) || []).filter(sid => sid !== socket.id);
      if (arr.length) {
        onlineUsers.set(u, arr);
      } else {
        onlineUsers.delete(u);
        // Update user offline status in database
        await User.findByIdAndUpdate(u, { 
          isOnline: false, 
          lastSeen: new Date() 
        }).catch(err => console.error('Error updating offline status:', err));
        io.emit('user_offline', { userId: u });
      }
    }
  });
});

const PORT = process.env.PORT || 5000;

// Start the server after initializing the database
(async () => {
  try {
    // Check required environment variables
    console.log('\n📋 Environment Check:');
    console.log(`  NODE_ENV: ${process.env.NODE_ENV || 'not set (defaults to development)'}`);
    console.log(`  MONGO_URI: ${process.env.MONGO_URI ? '✅ Set (' + process.env.MONGO_URI.substring(0, 30) + '...)' : '❌ Not set (will use in-memory DB)'}`);
    console.log(`  JWT_SECRET: ${process.env.JWT_SECRET ? '✅ Set' : '⚠️  Not set (using default "secret" - not secure for production!)'}`);
    console.log(`  PORT: ${process.env.PORT || '5000 (default)'}`);
    
    await initDatabase();
    const dbStatus = checkDbConnection();
    
    // Warn if critical env vars are missing in production
    if (process.env.NODE_ENV === 'production') {
      if (!process.env.MONGO_URI) {
        console.error('\n❌ CRITICAL: MONGO_URI not set in production!');
        console.error('   Set MONGO_URI in Render dashboard → Environment tab');
      }
      if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'secret') {
        console.warn('\n⚠️  WARNING: JWT_SECRET not set or using default in production!');
        console.warn('   Set a strong JWT_SECRET in Render dashboard → Environment tab');
      }
    }
    
    // #region agent log
    const fs = require('fs');
    const logPath = path.join(__dirname, '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({
        location:'server.js:startup',
        message:'Server startup complete',
        data:{
          port:PORT,
          nodeEnv:process.env.NODE_ENV,
          hasMongoUri:!!process.env.MONGO_URI,
          hasJwtSecret:!!process.env.JWT_SECRET,
          dbConnected:dbStatus.connected,
          dbState:dbStatus.state
        },
        timestamp:Date.now(),
        sessionId:'debug-session',
        runId:'mongodb-debug',
        hypothesisId:'A,B,C'
      })+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`\n🚀 Server running on port ${PORT}`);
      console.log(`📡 API: http://localhost:${PORT}/api`);
      console.log(`🔍 Health: http://localhost:${PORT}/health`);
      console.log(`🔧 Diagnostic: http://localhost:${PORT}/api/diagnostic`);
      console.log(`💾 Database: ${dbStatus.connected ? '✅ Connected' : '❌ Not Connected (' + dbStatus.state + ')'}`);
      console.log('\n💡 Tip: Visit /api/diagnostic to check system status\n');
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    console.error('Stack:', err.stack);
    process.exit(1);
  }
})();
