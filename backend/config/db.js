import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔍 MongoDB Connection Diagnostic');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Validate MONGODB_URI
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env file. Please add it and restart.');
    }

    // Validate MongoDB Atlas protocol
    if (!process.env.MONGODB_URI.includes('mongodb+srv://')) {
      throw new Error('MONGODB_URI must use mongodb+srv:// protocol for Atlas (not mongodb://)');
    }

    // Log masked connection string
    const uriWithoutPassword = process.env.MONGODB_URI.replace(/:[^:@]*@/, ':****@');
    console.log(`✓ Connection String: ${uriWithoutPassword}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`✓ Cluster: ${uriWithoutPassword.split('@')[1]?.split('/')[0] || 'Unknown'}`);
    console.log('');
    console.log('🔄 Attempting to connect to MongoDB Atlas...');
    console.log('   (This may take 10-30 seconds)\n');

    // Optimized connection options for MongoDB Atlas
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 2,
      retryWrites: true,
      retryReads: true,
      maxIdleTimeMS: 45000,
    });

    // If connection is successful
    console.log('✅ MongoDB Connected Successfully!\n');
    console.log(`📊 Connection Details:`);
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Port: ${conn.connection.port}`);
    console.log(`   Database: ${conn.connection.db.name}`);
    console.log(`   Readystate: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    return conn;
  } catch (error) {
    console.error('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('❌ MongoDB Connection Failed!\n');
    console.error(`Error: ${error.message}\n`);

    // IP Whitelist Issue
    if (error.message.includes('Could not connect') || error.message.includes('ECONNREFUSED')) {
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 IP WHITELIST ISSUE DETECTED\n');
      console.error('Your IP address is NOT whitelisted in MongoDB Atlas.\n');
      console.error('SOLUTION:');
      console.error('   1. Go to https://cloud.mongodb.com');
      console.error('   2. Click: Security → Network Access');
      console.error('   3. Click: "+ Add IP Address"');
      console.error('   4. Click: "Add Current IP Address"');
      console.error('   5. Wait 5-10 seconds for changes');
      console.error('   6. Run: node server.js\n');
    }

    // Authentication Failed
    if (error.message.includes('authentication failed') || error.message.includes('Authentication failed')) {
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 AUTHENTICATION FAILED\n');
      console.error('Your MongoDB credentials are incorrect.\n');
      console.error('SOLUTION:');
      console.error('   1. Check .env file MONGODB_URI');
      console.error('   2. Verify username and password');
      console.error('   3. Ensure special chars are encoded:');
      console.error('      → @ = %40');
      console.error('      → : = %3A');
      console.error('      → # = %23');
      console.error('   4. Copy new URI from MongoDB Atlas\n');
    }

    // Cluster Not Found
    if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 CLUSTER NOT FOUND\n');
      console.error('The cluster name is invalid or not deployed.\n');
      console.error('SOLUTION:');
      console.error('   1. Check cluster name in MONGODB_URI');
      console.error('   2. Verify cluster exists in Atlas');
      console.error('   3. Ensure cluster is deployed');
      console.error('   4. Copy URI directly from MongoDB Atlas\n');
    }

    // Missing Environment Variable
    if (error.message.includes('not defined in .env')) {
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 MONGODB_URI NOT LOADED\n');
      console.error('The .env file is missing or MONGODB_URI is not set.\n');
      console.error('SOLUTION:');
      console.error('   1. Create/check .env file in backend/ folder');
      console.error('   2. Add: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db');
      console.error('   3. Restart the server\n');
    }

    // Wrong Protocol
    if (error.message.includes('mongodb+srv')) {
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 WRONG MONGODB PROTOCOL\n');
      console.error('Use mongodb+srv:// for Atlas (NOT mongodb://).\n');
      console.error('SOLUTION:');
      console.error('   1. Update .env MONGODB_URI');
      console.error('   2. Use: mongodb+srv:// (not mongodb://)');
      console.error('   3. Get URI from MongoDB Atlas Connect dialog\n');
    }

    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('Full Error Details:');
    console.error(error.stack || error);
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(1);
  }
};

export default connectDB;
