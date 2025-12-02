import { Router } from 'express';
import { generateCompletion, scheduleTrainingJob } from '../services/aiService.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

router.post('/chat', (req, res, next) => {
  try {
    const result = generateCompletion(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/train', (req, res, next) => {
  try {
    const job = scheduleTrainingJob(req.body);
    res.status(202).json(job);
  } catch (error) {
    next(error);
  }
});

export default router;
