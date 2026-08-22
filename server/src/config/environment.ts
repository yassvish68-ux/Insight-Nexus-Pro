import dotenv from 'dotenv';
dotenv.config();

const requiredEnvVars = ['MONGODB_URI', 'PORT'] as const;

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/insight-nexus-pro',
  mockMode: process.env.MOCK_MODE === 'true',

  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
    privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
  },

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
  },

  stabilityAI: {
    apiKey: process.env.STABILITY_AI_API_KEY || '',
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
    aiAnalysisDailyLimit: parseInt(process.env.AI_ANALYSIS_DAILY_LIMIT || '10', 10),
    aiDesignDailyLimit: parseInt(process.env.AI_DESIGN_DAILY_LIMIT || '5', 10),
  },
} as const;

export function validateEnvironment(): void {
  if (config.mockMode) {
    console.log('🎭 MOCK MODE ACTIVE — Running without external APIs');
    return;
  }
  const missing = requiredEnvVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}
