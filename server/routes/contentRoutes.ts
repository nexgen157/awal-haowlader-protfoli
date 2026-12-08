import { Router } from 'express';
import { readPortfolioContent } from '../utils/store.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const content = await readPortfolioContent();
    res.status(200).json({
      success: true,
      content,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
