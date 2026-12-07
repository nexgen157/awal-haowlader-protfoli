import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { serverConfig } from './config/env.js';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.js';
import { apiGeneralLimiter } from './middleware/rateLimiter.js';
import contactRoutes from './routes/contactRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", ...serverConfig.clientOrigins],
        upgradeInsecureRequests: null,
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }
      if (serverConfig.clientOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS policy'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '16kb' }));
app.use('/api', apiGeneralLimiter);

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    environment: serverConfig.nodeEnv,
    emailConfigured: serverConfig.isEmailConfigured,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/contact', contactRoutes);
app.use('/api/*', notFoundApiHandler);

// Serve built frontend assets when deployed as a unified Node service
const clientDistDir = path.resolve(__dirname, '..', 'dist');
if (serverConfig.nodeEnv === 'production' && fs.existsSync(clientDistDir)) {
  app.use(
    express.static(clientDistDir, {
      maxAge: '7d',
      index: false,
    })
  );

  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistDir, 'index.html'));
  });
}

app.use(errorHandler);

app.listen(serverConfig.port, () => {
  console.info(
    `[Portfolio Server] Listening on http://localhost:${serverConfig.port} (${serverConfig.nodeEnv})`
  );
  console.info(
    `[Portfolio Server] Email notification delivery: ${
      serverConfig.isEmailConfigured ? 'SMTP configured' : 'Not configured (validation-only mode)'
    }`
  );
});
