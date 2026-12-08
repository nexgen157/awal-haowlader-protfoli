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
    html: `
      <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #d9e4f5;background:#ffffff;color:#071426;">
        <div style="background:#071426;color:#ffffff;padding:20px 24px;border-bottom:3px solid #3987FF;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#3987FF;">New Portfolio Inquiry</p>
          <h2 style="margin:6px 0 0;font-size:20px;">${data.subject}</h2>
        </div>
        <div style="padding:24px;">
          <p style="margin:0 0 8px;"><strong>Reference ID:</strong> ${referenceId}</p>
          <p style="margin:0 0 8px;"><strong>Full Name:</strong> ${data.fullName}</p>
          <p style="margin:0 0 16px;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
          <div style="padding:16px;background:#EAF3FF;border-left:3px solid #3987FF;white-space:pre-line;line-height:1.6;">
            ${data.message}
          </div>
        </div>
      </div>
    `,
  });

  return {
    delivered: true,
    mode: 'smtp',
    referenceId,
  };
}
