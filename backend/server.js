import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Import routes
import userRoutes from './routes/userRoutes.js';
import tripRoutes from './routes/tripRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

// Load all possible .env files
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Startup Verification
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('📋 Environment Configuration Verification');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

// Verify all required environment variables
const requiredVars = {
  'PORT': PORT,
  'NODE_ENV': NODE_ENV,
  'MONGODB_URI': process.env.MONGODB_URI,
  'JWT_SECRET': process.env.JWT_SECRET,
};

let envValid = true;
for (const [key, value] of Object.entries(requiredVars)) {
  if (!value) {
    console.log(`❌ ${key}: Missing`);
    envValid = false;
  } else {
    console.log(`✅ ${key}: Loaded`);
  }
}

if (!envValid) {
  console.error('\n❌ Missing required environment variables!');
  console.error('Please check your .env file and try again.\n');
  process.exit(1);
}

console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
console.log('🔄 Connecting to MongoDB...\n');

// Step 1: Connect to MongoDB FIRST (before starting server)
await connectDB();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request bodies

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Blink Adventures India Backend Running',
    timestamp: new Date().toISOString(),
    status: 'success',
    databaseConnected: true,
    apiVersion: '1.0.0',
    endpoints: {
      users: '/api/users',
      trips: '/api/trips',
      bookings: '/api/bookings',
      contacts: '/api/contacts',
      health: '/api/health'
    }
  });
});

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    nodeVersion: process.version,
    databaseStatus: 'connected'
  });
});

// ==================== API Routes ====================

// User routes
app.use('/api/users', userRoutes);

// Trip routes
app.use('/api/trips', tripRoutes);

// Booking routes
app.use('/api/bookings', bookingRoutes);

// Contact routes
app.use('/api/contacts', contactRoutes);

// ==================== Error Handling ====================

// 404 Not Found Middleware
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path,
    method: req.method,
    message: `${req.method} ${req.path} endpoint does not exist`
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: err.message,
      details: err.errors
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      error: 'Duplicate Field',
      message: `Duplicate value for ${Object.keys(err.keyValue).join(', ')} field`
    });
  }

  // Default error response
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.error || 'Internal Server Error',
    message: err.message,
    ...(NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   ✅ Blink Adventures India Backend Server Running    ║
║   🚀 Server Running on Port ${String(PORT).padEnd(25)} ║
║   💾 MongoDB Connected                                ║
║   🌍 Environment: ${String(NODE_ENV).padEnd(22)} ║
║                                                        ║
║   📍 API Endpoints:                                    ║
║      • Root:     http://localhost:${PORT}/            ║
║      • Health:   http://localhost:${PORT}/api/health  ║
║      • Users:    http://localhost:${PORT}/api/users   ║
║      • Trips:    http://localhost:${PORT}/api/trips   ║
║      • Bookings: http://localhost:${PORT}/api/bookings║
║      • Contacts: http://localhost:${PORT}/api/contacts║
║                                                        ║
║   📦 Ready to receive requests!                       ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
  `);
});

export default app;
