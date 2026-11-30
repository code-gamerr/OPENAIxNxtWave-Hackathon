import { beforeAll, afterAll } from 'vitest';
import mongoose from 'mongoose';

// Set environment variables for testing
process.env.USE_MOCK_AI = 'true';
process.env.NODE_ENV = 'test';

// Setup test database connection before all tests
beforeAll(async () => {
  // Use test database or mock database
  const testDbUri = process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/kiranaconnect_test';
  
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(testDbUri, { 
        serverSelectionTimeoutMS: 2000,
        connectTimeoutMS: 2000
      });
      console.log('[Test Setup] Connected to test database');
    }
  } catch (error) {
    console.warn('[Test Setup] Could not connect to MongoDB, database-dependent tests will be skipped');
  }
}, 15000); // Increased timeout

// Cleanup after all tests
afterAll(async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.dropDatabase();
      await mongoose.connection.close();
      console.log('[Test Cleanup] Disconnected from test database');
    }
  } catch (error) {
    console.warn('[Test Cleanup] Error during cleanup (expected if MongoDB not running)');
  }
}, 15000); // Increased timeout
