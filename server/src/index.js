import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

import config from './config/env.js';
import connectDB from './config/db.js';
import redis from './config/redis.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// ─── Security & Parsing ─────────────────────────────
app.use(helmet());
app.use(cors({
  origin: config.CLIENT_URL,
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Logging ─────────────────────────────────────────
if (config.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// ─── Rate Limiting ───────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/', limiter);

// ─── Health Check ────────────────────────────────────
app.get('/api/health', async (req, res) => {
  const mongoStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  let redisStatus = 'disconnected';
  try {
    await redis.ping();
    redisStatus = 'connected';
  } catch (e) {
    redisStatus = 'disconnected';
  }

  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.NODE_ENV,
    connections: {
      mongodb: mongoStatus,
      redis: redisStatus,
    },
  });
});

// ─── API Routes (added in later plans) ──────────────
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import { authenticate } from './middleware/auth.js';

app.use('/api/auth', authRoutes);
app.use('/api/projects', authenticate, projectRoutes);

// ─── 404 Handler ─────────────────────────────────────
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// ─── Error Handler ───────────────────────────────────
app.use(errorHandler);

// ─── Start Server ────────────────────────────────────
const startServer = async () => {
  try {
    // Connect to databases
    await connectDB();

    try {
      await redis.connect();
    } catch (redisErr) {
      console.warn('⚠ Redis connection failed (non-critical for dev):', redisErr.message);
    }

    // Start listening
    const server = app.listen(config.PORT, () => {
      console.log(`
╔══════════════════════════════════════════════════╗
║     Model Builder API Server                     ║
║     Port: ${String(config.PORT).padEnd(39)}║
║     Environment: ${config.NODE_ENV.padEnd(32)}║
╚══════════════════════════════════════════════════╝
      `);
    });

    // Graceful shutdown
    const shutdown = async (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        await mongoose.connection.close();
        redis.disconnect();
        console.log('Server shut down complete.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
