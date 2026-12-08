import crypto from 'node:crypto';
import { Router } from 'express';
import { serverConfig } from '../config/env.js';
import { createAdminToken, requireAdminAuth } from '../middleware/adminAuth.js';
import { HttpError } from '../middleware/errorHandler.js';
import {
  deleteInquiry,
  readInquiries,
  updateInquiryStatus,
  writePortfolioContent,
  type StoredInquiry,
} from '../utils/store.js';

const router = Router();

router.post('/login', (req, res, next) => {
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  const a = Buffer.from(password);
  const b = Buffer.from(serverConfig.adminPassword);

  if (!password || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    next(new HttpError(401, 'Invalid admin password.'));
    return;
  }

  const token = createAdminToken();
  res.status(200).json({
    success: true,
    token,
  });
});

router.get('/session', requireAdminAuth, (_req, res) => {
  res.status(200).json({
    success: true,
    authenticated: true,
    emailConfigured: serverConfig.isEmailConfigured,
  });
});

router.put('/content', requireAdminAuth, async (req, res, next) => {
  try {
    const content = req.body?.content;
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      throw new HttpError(400, 'Invalid content payload.');
    }
    await writePortfolioContent(content as Record<string, unknown>);
    res.status(200).json({
      success: true,
      message: 'Portfolio content saved successfully.',
    });
  } catch (error) {
    next(error);
  }
});

router.get('/inquiries', requireAdminAuth, async (_req, res, next) => {
  try {
    const inquiries = await readInquiries();
    res.status(200).json({
      success: true,
      inquiries,
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/inquiries/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const status = req.body?.status as StoredInquiry['status'] | undefined;
    if (status !== 'new' && status !== 'read' && status !== 'replied') {
      throw new HttpError(400, 'Invalid inquiry status.');
    }
    const updated = await updateInquiryStatus(String(req.params.id), status);
    if (!updated) {
      throw new HttpError(404, 'Inquiry not found.');
    }
    res.status(200).json({
      success: true,
      inquiry: updated,
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/inquiries/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const removed = await deleteInquiry(String(req.params.id));
    if (!removed) {
      throw new HttpError(404, 'Inquiry not found.');
    }
    res.status(200).json({
      success: true,
      message: 'Inquiry deleted.',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
