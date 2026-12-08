import { Router } from 'express';
import { requireAdminAuth } from '../middleware/adminAuth.js';
import { HttpError } from '../middleware/errorHandler.js';
import { readMediaLibrary, removeMediaItem, saveUploadedMedia } from '../utils/mediaStore.js';
import { readPortfolioContent } from '../utils/store.js';

const router = Router();

router.get('/', requireAdminAuth, async (_req, res, next) => {
  try {
    const items = await readMediaLibrary();
    res.status(200).json({ success: true, items });
  } catch (error) {
    next(error);
  }
});

router.post('/upload', requireAdminAuth, async (req, res, next) => {
  try {
    const { name, dataUrl, folder, category, width, height } = req.body ?? {};
    if (typeof dataUrl !== 'string' || typeof name !== 'string') {
      throw new HttpError(400, 'Image name and dataUrl are required.');
    }
    const item = await saveUploadedMedia({
      name,
      dataUrl,
      folder: typeof folder === 'string' ? folder : 'general',
      category: typeof category === 'string' ? category : 'general',
      width: typeof width === 'number' ? width : undefined,
      height: typeof height === 'number' ? height : undefined,
    });
    res.status(201).json({
      success: true,
      item: {
        ...item,
        url: process.env.VERCEL ? dataUrl : item.url,
      },
    });
  } catch (error) {
    next(error instanceof HttpError ? error : new HttpError(400, (error as Error).message));
  }
});

router.delete('/:id', requireAdminAuth, async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const force = req.query.force === 'true';
    const items = await readMediaLibrary();
    const target = items.find((item) => item.id === id);
    if (!target) {
      throw new HttpError(404, 'Media item not found.');
    }

    if (!force) {
      const content = await readPortfolioContent();
      const serialized = content ? JSON.stringify(content) : '';
      if (serialized.includes(target.url)) {
        res.status(409).json({
          success: false,
          inUse: true,
          message: 'This image is currently used on the live website. Confirm force delete to remove it.',
        });
        return;
      }
    }

    await removeMediaItem(id);
    res.status(200).json({ success: true, message: 'Media item deleted.' });
  } catch (error) {
    next(error);
  }
});

export default router;
