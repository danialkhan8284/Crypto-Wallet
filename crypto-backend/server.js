const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'], // React/Vite dev server
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads folder if not exists
const uploadsDir = path.join(__dirname, 'uploads/profile-pictures');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory:', uploadsDir);
}

// Static folder for uploaded images (BEFORE routes)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crypto_wallet_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log('✅ MongoDB Connected Successfully');
  console.log(`📊 Database: ${mongoose.connection.name}`);
})
.catch(err => {
  console.error('❌ MongoDB Connection Error:', err.message);
  console.error('🔧 Make sure MongoDB is running: mongod --dbpath=/path/to/data');
  process.exit(1);
});

// MongoDB connection events
mongoose.connection.on('connected', () => {
  console.log('📡 MongoDB connection established');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB connection disconnected');
});

// Import Routes
const authRoutes = require('./src/routes/authRoutes');

// Routes
app.use('/api/auth', authRoutes);

// Test Route - Home
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🚀 Crypto Wallet Backend API is Running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout',
        profile: {
          get: 'GET /api/auth/profile',
          update: 'PUT /api/auth/profile',
          delete: 'DELETE /api/auth/profile',
          picture: {
            upload: 'POST /api/auth/upload-profile-picture',
            remove: 'DELETE /api/auth/profile-picture'
          }
        },
        changePassword: 'POST /api/auth/changePassword'
      },
      health: 'GET /api/health',
      staticFiles: 'GET /uploads/:filename'
    },
    uploads: {
      profilePictures: 'uploads/profile-pictures/',
      maxSize: '5MB',
      allowedTypes: 'JPEG, PNG, GIF, WEBP'
    }
  });
});

// Health Check
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  let dbStatusText;
  
  switch(dbStatus) {
    case 0: dbStatusText = 'disconnected'; break;
    case 1: dbStatusText = 'connected'; break;
    case 2: dbStatusText = 'connecting'; break;
    case 3: dbStatusText = 'disconnecting'; break;
    default: dbStatusText = 'unknown';
  }
  
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: {
      status: dbStatusText,
      readyState: dbStatus,
      name: mongoose.connection.name,
      host: mongoose.connection.host
    },
    server: {
      uptime: process.uptime(),
      platform: process.platform,
      nodeVersion: process.version,
      memory: process.memoryUsage()
    },
    uploads: {
      directory: uploadsDir,
      exists: fs.existsSync(uploadsDir)
    }
  });
});

// File upload test endpoint
app.get('/api/test-upload', (req, res) => {
  res.json({
    success: true,
    message: 'Upload system test',
    uploadsPath: path.join(__dirname, 'uploads'),
    uploadsDir: uploadsDir,
    exists: fs.existsSync(uploadsDir),
    files: fs.existsSync(uploadsDir) ? fs.readdirSync(uploadsDir) : []
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('🔴 Server Error:', err.stack);
  
  // Multer file upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File too large. Maximum size is 5MB'
    });
  }
  
  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      success: false,
      message: 'Invalid file upload'
    });
  }
  
  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
  
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired'
    });
  }
  
  // Default error
  res.status(err.status || 500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    requestedUrl: req.originalUrl,
    method: req.method,
    availableEndpoints: {
      home: 'GET /',
      health: 'GET /api/health',
      auth: '/api/auth/*'
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Static files: http://localhost:${PORT}/uploads/`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  
  // Check uploads directory
  if (fs.existsSync(uploadsDir)) {
    console.log(`✅ Uploads directory ready: ${uploadsDir}`);
  } else {
    console.warn(`⚠️ Uploads directory not found: ${uploadsDir}`);
    console.log(`📁 Creating uploads directory...`);
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('🛑 Shutting down server gracefully...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('🛑 Received SIGTERM, shutting down...');
  await mongoose.connection.close();
  console.log('✅ MongoDB connection closed');
  process.exit(0);
});