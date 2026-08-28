import mongoose from "mongoose";
import { logger } from "../utils/logger";

let mongoReady = false;

export async function connectMongo(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    logger.warn("MONGODB_URI is not configured; running MORVO ERP in demo mode");
    return;
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10,
  });
  mongoReady = true;
  logger.info("MongoDB connected");
}

export function isMongoReady(): boolean {
  return mongoReady && mongoose.connection.readyState === 1;
}

export async function disconnectMongo(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  mongoReady = false;
}