import { Router } from 'express';
import { getContactStatus, submitContactForm } from '../controllers/contactController.js';
import { contactSubmissionLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/status', getContactStatus);
router.post('/', contactSubmissionLimiter, submitContactForm);

export default router;
