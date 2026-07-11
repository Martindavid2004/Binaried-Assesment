const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod = null;

const connectDB = async () => {
  try {
    let dbUrl = process.env.MONGODB_URI;

    if (!dbUrl) {
      console.log('No MONGODB_URI found in environment. Starting in-memory MongoDB server...');
      mongod = await MongoMemoryServer.create();
      dbUrl = mongod.getUri();
      console.log(`In-memory MongoDB server successfully started.`);
    }

    const conn = await mongoose.connect(dbUrl, {
      dbName: 'zenith_taskboard'
    });
    console.log(`MongoDB Connected to host: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    if (mongod) {
      await mongod.stop();
    }
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error(`Error during MongoDB disconnect: ${error.message}`);
  }
};

module.exports = { connectDB, disconnectDB };
