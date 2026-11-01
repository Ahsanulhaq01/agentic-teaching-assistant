import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { DB_NAME } from '../constants.js';

dotenv.config();

async function connectDB() {
  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    console.log(`DB connected Successfully ! hostname : ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log(`DB connection failed ${error}`);
  }
}

export { connectDB };
