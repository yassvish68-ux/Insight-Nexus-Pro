import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config, validateEnvironment } from './config/environment';
import { connectDatabase } from './config/database';
import { generateDesigns, analyzeRoom, DesignRequest } from './services/aiService';
import { logger } from './utils/logger';

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: config.frontendUrl || '*',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    mockMode: config.mockMode,
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    mockMode: config.mockMode,
  });
});

// AI Design Generation
app.post('/api/ai/generate-design', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const request: DesignRequest = req.body;
    const designs = generateDesigns(request);
    res.json({
      designs,
      success: true,
    });
  } catch (error) {
    next(error);
  }
});

// Room Analysis
app.post('/api/ai/analyze-room', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { roomType, hasImage } = req.body;
    const analysis = analyzeRoom(roomType, Boolean(hasImage));
    res.json(analysis);
  } catch (error) {
    next(error);
  }
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  logger.error('Unhandled Server Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: config.nodeEnv === 'development' ? err.message : undefined,
  });
});

// Start server
async function startServer() {
  try {
    validateEnvironment();

    if (!config.mockMode) {
      try {
        await connectDatabase();
      } catch (dbErr) {
        logger.warn('⚠️ Could not connect to MongoDB, continuing in fallback mode:', dbErr);
      }
    }

    app.listen(config.port, () => {
      logger.info(`🚀 Insight Nexus Pro Server running on port ${config.port}`);
      logger.info(`🌐 Environment: ${config.nodeEnv}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

if (process.env.NODE_ENV !== 'test') {
  startServer();
}

export default app;
