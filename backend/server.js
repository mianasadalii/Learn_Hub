// Main Express server file for LearnHub Project 1 (Local Dev + Railway Ready)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route (used by Railway)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'LearnHub Project 1 API is running!' });
});

// Mount API routes under /api (used by production React app)
app.use('/api', authRoutes);
app.use('/api', courseRoutes);

// Keep direct API routes working for Postman (e.g. GET /courses, POST /register)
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
app.use('/', directApiRouter);

// Serve built React frontend in production (single-service Railway deployment)
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({ message: 'LearnHub Project 1 API is running!' });
  });
}

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
