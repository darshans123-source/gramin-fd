import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/gramin_smart_gp';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(connStr);
      console.log('✅ MongoDB Connected successfully.');
    }
  } catch (error) {
    console.log('⚠️ MongoDB Connection Note (Running in mock fallback mode):', error.message);
  }
};
