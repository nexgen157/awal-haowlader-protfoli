import dotenv from 'dotenv';

dotenv.config();

export interface ServerConfig {
  port: number;
  nodeEnv: string;
  clientOrigins: string[];
  adminPassword: string;
  adminTokenSecret: string;
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    recipientEmail: string;
    senderName: string;
  };
  isEmailConfigured: boolean;
}

const rawOrigins = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';
const clientOrigins = rawOrigins
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const smtpHost = (process.env.SMTP_HOST ?? '').trim();
const smtpUser = (process.env.SMTP_USER ?? '').trim();
const smtpPass = (process.env.SMTP_PASS ?? '').trim();

export const serverConfig: ServerConfig = {
  port: Number.parseInt(process.env.PORT ?? '5000', 10) || 5000,
  nodeEnv: process.env.NODE_ENV ?? 'development',
  clientOrigins,
  adminPassword: (process.env.ADMIN_PASSWORD ?? 'awawnex@2024').trim(),
  adminTokenSecret: (process.env.ADMIN_TOKEN_SECRET ?? 'nexgen-portfolio-secret-key').trim(),
  smtp: {
    host: smtpHost,
    port: Number.parseInt(process.env.SMTP_PORT ?? '587', 10) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: smtpUser,
    pass: smtpPass,
    recipientEmail: (process.env.CONTACT_RECIPIENT_EMAIL ?? 'nexgentechbd2025@gmail.com').trim(),
    senderName: (process.env.CONTACT_SENDER_NAME ?? 'Md. Awal Howlader Portfolio').trim(),
  },
  isEmailConfigured: Boolean(smtpHost && smtpUser && smtpPass),
};
