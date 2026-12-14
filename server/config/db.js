import mongoose from 'mongoose';

/**
 * Connect to MongoDB if MONGODB_URI is set. The API keeps running without a
 * database: inquiry submissions then return 503 and the UI offers WhatsApp.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[db] MONGODB_URI not set: running without a database (contact form will fall back to WhatsApp).');
    return;
  }
  mongoose.connection.on('connected', () => console.log('[db] MongoDB connected'));
  mongoose.connection.on('error', (err) => console.error('[db] MongoDB error:', err.message));
  mongoose.connection.on('disconnected', () => console.warn('[db] MongoDB disconnected'));
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  } catch (err) {
    console.error('[db] Initial connection failed:', err.message);
  }
}

export const isDBConnected = () => mongoose.connection.readyState === 1;
