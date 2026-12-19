// Main Express server for LearnHub Project 2 (Local Dev + Railway Ready)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Check required env variable
if (!process.env.JWT_SECRET) {
  console.error('Missing JWT_SECRET environment variable!');
  process.exit(1);
}

// Connect to MongoDB
connectDB();

// Middleware (supports single URL or comma-separated URLs in CLIENT_URL)
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5174')
  .split(',')
  .map((url) => url.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / Postman / curl or matching configured origins
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
        return callback(null, true);
      }
      return callback(new Error('Blocked by CORS policy'));
    },
    credentials: true,
  })
);
app.use(express.json());

// Health check route (used by Railway)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'LearnHub Project 2 API is running!',
  });
});

// Mount API routes under /api (used by production React app)
app.use('/api', authRoutes);
app.use('/api', courseRoutes);
app.use('/api', enrollmentRoutes);
app.use('/api', adminRoutes);

// Keep direct API routes working for Postman (e.g. GET /courses, POST /enroll)
// If a browser requests HTML (page refresh), exit directApiRouter to serve React index.html
const directApiRouter = express.Router();
directApiRouter.use((req, res, next) => {
  const acceptsHtml = req.headers.accept && req.headers.accept.includes('text/html');
  if (req.method === 'GET' && acceptsHtml) {
    return next('router');
  }
  next();
});
directApiRouter.use('/', authRoutes);
directApiRouter.use('/', courseRoutes);
directApiRouter.use('/', enrollmentRoutes);
directApiRouter.use('/', adminRoutes);
app.use('/', directApiRouter);

// Handle unknown /api/* routes with JSON 404
app.use('/api', notFound);

// Serve built React frontend in production (single-service Railway deployment)
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      message: 'LearnHub Project 2 API is running!',
      status: 'ok',
    });
  });
  app.use(notFound);
}

// Global error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
