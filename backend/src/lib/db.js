import mongoose from 'mongoose';
import { ENV } from './env.js';

export const connectDB = async () => {
  try {
    const dbConnection = await mongoose.connect(ENV.MONGODB_URI);
    console.log('Connected to MongoDB: ', dbConnection.connection.host);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};