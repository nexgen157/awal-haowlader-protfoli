import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { serverConfig } from '../config/env.js';
import { HttpError } from '../middleware/errorHandler.js';
import { dispatchContactNotification } from '../utils/mailer.js';
import { appendInquiry } from '../utils/store.js';
import { validateContactInput } from '../utils/validation.js';

export function getContactStatus(_req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    emailConfigured: serverConfig.isEmailConfigured,
    mode: serverConfig.isEmailConfigured ? 'smtp' : 'validated-only',
  });
}

export async function submitContactForm(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const validation = validateContactInput(req.body);

    if (!validation.valid || !validation.data) {
      if (validation.isSpam) {
        throw new HttpError(400, validation.errors.spam ?? 'Invalid submission.');
      }
      throw new HttpError(
        422,
        'Please review the highlighted fields and try again.',
        validation.errors as Record<string, string>
      );
    }

    const delivery = await dispatchContactNotification(validation.data);

    await appendInquiry({
      id: crypto.randomUUID(),
      referenceId: delivery.referenceId,
      fullName: validation.data.fullName,
      email: validation.data.email,
      subject: validation.data.subject,
      message: validation.data.message,
      emailDelivered: delivery.delivered,
      status: 'new',
      createdAt: new Date().toISOString(),
    });

    res.status(delivery.delivered ? 201 : 202).json({
      success: true,
      delivered: delivery.delivered,
      mode: delivery.mode,
      referenceId: delivery.referenceId,
      message: delivery.delivered
        ? 'Thank you. Your message has been sent and saved.'
        : 'Your inquiry was saved to the Admin Panel (Ref: ' +
          delivery.referenceId +
          '). Email notifications await SMTP credentials in .env.',
    });
  } catch (error) {
    next(error);
  }
}
