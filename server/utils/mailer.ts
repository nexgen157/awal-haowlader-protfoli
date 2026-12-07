import nodemailer from 'nodemailer';
import { serverConfig } from '../config/env.js';
import type { SanitizedContactData } from './validation.js';

export interface MailDeliveryResult {
  delivered: boolean;
  mode: 'smtp' | 'validated-only';
  referenceId: string;
}

function createReferenceId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INQ-${timestamp}-${suffix}`;
}

export async function dispatchContactNotification(
  data: SanitizedContactData
): Promise<MailDeliveryResult> {
  const referenceId = createReferenceId();

  if (!serverConfig.isEmailConfigured) {
    // Email credentials are not configured; do not pretend an email was delivered.
    console.info(
      `[Contact API] Inquiry ${referenceId} validated (SMTP not configured). From: ${data.email} | Subject: ${data.subject}`
    );
    return {
      delivered: false,
      mode: 'validated-only',
      referenceId,
    };
  }

  const transporter = nodemailer.createTransport({
    host: serverConfig.smtp.host,
    port: serverConfig.smtp.port,
    secure: serverConfig.smtp.secure,
    auth: {
      user: serverConfig.smtp.user,
      pass: serverConfig.smtp.pass,
    },
  });

  await transporter.sendMail({
    from: `"${serverConfig.smtp.senderName}" <${serverConfig.smtp.user}>`,
    to: serverConfig.smtp.recipientEmail,
    replyTo: data.email,
    subject: `[Portfolio Inquiry | ${referenceId}] ${data.subject}`,
    text: [
      `Reference ID: ${referenceId}`,
      `From: ${data.fullName} <${data.email}>`,
      `Subject: ${data.subject}`,
      '',
      'Message:',
      data.message,
    ].join('\n'),
  });

  return {
    delivered: true,
    mode: 'smtp',
    referenceId,
  };
}
