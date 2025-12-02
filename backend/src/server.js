import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import aiRouter from './routes/ai.js';
import { config } from './config/index.js';

const app = express();

app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.allowedOrigins.length === 0) {
        return callback(null, true);
      }
      if (config.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(morgan(config.env === 'production' ? 'combined' : 'dev'));

app.use('/api', aiRouter);

app.use((err, req, res, next) => {
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'Origin not allowed' });
  }
  const status = err.status || 400;
  res.status(status).json({ error: err.message || 'Unknown error' });
});

app.listen(config.port, () => {
  // eslint-disable-next-line no-console
  console.log(`AI backend listening on port ${config.port}`);
});
