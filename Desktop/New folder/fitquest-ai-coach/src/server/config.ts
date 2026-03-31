// src/server/config.ts

import dotenv from 'dotenv';

dotenv.config();

const config = {
    port: process.env.PORT || 3000,
    dbConnectionString: process.env.DB_CONNECTION_STRING || 'mongodb://localhost:27017/fitquest',
    geminiApiKey: process.env.GEMINI_API_KEY || '',
    geminiApiUrl: process.env.GEMINI_API_URL || 'https://api.gemini.com/v1',
};

export default config;