/**
 * Server Entry Point
 * Start the Express server and initialize database
 */

require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/database');
const { syncModels } = require('./models/index');

const PORT = process.env.PORT || 3000;

// Initialize database and start server
const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Sync database models (set force: true only for development to drop tables)
    // In production, use migrations instead
    const forceSync = process.env.NODE_ENV === 'development' && process.env.FORCE_SYNC === 'true';
    if (forceSync) {
      console.log('⚠️  Force syncing database (dropping all tables)...');
      await syncModels(true);
    } else {
      await syncModels(false);
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
      console.log(`📡 API Base URL: http://localhost:${PORT}/api/${process.env.API_VERSION || 'v1'}`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/${process.env.API_VERSION || 'v1'}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
  // Close server & exit process
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  process.exit(1);
});

// Start the server
startServer();

