import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export function isDbConfigured() {
  const uri = (process.env.MONGODB_URI || "").trim();
  if (!uri) return false;
  if (uri.includes("cluster.example.mongodb.net")) return false;
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

/**
 * Lazily connects to MongoDB using Mongoose with connection caching across
 * serverless / Next.js Route Handler invocations.
 */
export async function dbConnect() {
  const uri = (process.env.MONGODB_URI || "").trim();
  if (!uri || !isDbConfigured()) {
    throw new Error("MONGODB_URI environment variable is not configured");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        maxPoolSize: 10,
      })
      .then((mongooseInstance) => mongooseInstance);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
