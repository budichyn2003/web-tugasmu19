import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

// Import routes (akan dibuat nanti)
import authRoutes from './routes/auth.js';
import layananRoutes from './routes/layanan.js';
import pricelistRoutes from './routes/pricelist.js';
import pembayaranRoutes from './routes/pembayaran.js';
import pertemuanRoutes from './routes/pertemuan.js';
import tugasRoutes from './routes/tugas.js';
import proyekRoutes from './routes/proyek.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/layanan', layananRoutes);
app.use('/api/pricelist', pricelistRoutes);
app.use('/api/pembayaran', pembayaranRoutes);
app.use('/api/pertemuan', pertemuanRoutes);
app.use('/api/tugas', tugasRoutes);
app.use('/api/proyek', proyekRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Terjadi kesalahan pada server'
  });
});

export default app;