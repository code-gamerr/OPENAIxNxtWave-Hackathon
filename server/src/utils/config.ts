import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';

export const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv,
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  // Default to mock AI in test environment or when explicitly set
  useMockAI: nodeEnv === 'test' || process.env.USE_MOCK_AI === 'true',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

export const isDevelopment = config.nodeEnv === 'development';
export const isProduction = config.nodeEnv === 'production';
