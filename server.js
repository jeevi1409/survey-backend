const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Security & logging ──────────────────────────────────────────────────────
app.use(helmet());
app.use(cors());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ─── Body parsers ────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Static files (uploaded survey images) ───────────────────────────────────
app.use('/uploads', express.static('uploads'));

// ─── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/auth.routes'));
app.use('/api/leads',         require('./routes/lead.routes'));
app.use('/api/surveys',       require('./routes/survey.routes'));
app.use('/api/attendance',    require('./routes/attendance.routes'));
app.use('/api/notifications', require('./routes/notification.routes'));
app.use('/api/dashboard',     require('./routes/dashboard.routes'));
app.use('/api/reports',       require('./routes/report.routes'));
app.use('/api/geologs',       require('./routes/geoLog.routes'));

// ─── Health check ────────────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({
  message: 'Survey & Workforce Management API',
  version: '1.0.0',
  status: 'running',
}));

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ─── Global error handler ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);

  // Multer file type errors
  if (err.message && err.message.includes('Only')) {
    return res.status(400).json({ success: false, message: err.message });
  }

  res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
});

// ─── Start server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(` Survey & Workforce API`);
  console.log(` Port    : ${PORT}`);
  console.log(` Env     : ${process.env.NODE_ENV || 'development'}`);
  console.log(`========================================\n`);
});

module.exports = app;