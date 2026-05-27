require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');
const { testConnection } = require('./config/db');

const bookingRoutes = require('./routes/bookings');
const authRoutes    = require('./routes/auth');
const driverRoutes  = require('./routes/drivers');
const vehicleRoutes = require('./routes/vehicles');
const aiRoutes      = require('./routes/ai');

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// ─── Routes ──────────────────────────────────────────────────
app.get('/api/healthz', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' }));
app.use('/api/auth',     authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/drivers',  driverRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/ai',       aiRoutes);

// ─── 404 ─────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, error: `Route ${req.method} ${req.path} not found` }));

// ─── Error handler ───────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message || 'Internal server error' });
});

// ─── Start ───────────────────────────────────────────────────
async function start() {
  await testConnection();
  app.listen(PORT, () => {
    console.log('\n🚗  PR Cabs API Server');
    console.log(`    URL:      http://localhost:${PORT}`);
    console.log(`    Health:   http://localhost:${PORT}/api/healthz`);
    console.log(`    Password: ${process.env.ADMIN_PASSWORD || 'prcabs2024'}`);
    console.log('    Press Ctrl+C to stop\n');
  });
}
start();
