import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

// Attempt database connection
connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Gramin Smart GP Backend Server running on port ${PORT}`);
  console.log(`🌐 Health check endpoint: http://localhost:${PORT}/api/health`);
});
