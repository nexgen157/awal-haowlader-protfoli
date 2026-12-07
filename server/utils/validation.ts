export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
  formLoadedAt?: number;
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  spam?: string;
}

export interface SanitizedContactData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips ASCII control characters and normalizes whitespace to prevent header/HTML injection.
 */
export function sanitizeText(value: unknown, preserveNewlines = false): string {
  if (typeof value !== 'string') return '';
  const withoutControl = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  const escaped = withoutControl.replace(/[<>]/g, (char) => (char === '<' ? '&lt;' : '&gt;'));
  if (preserveNewlines) {
    return escaped.replace(/\r\n/g, '\n').trim();
  }
  return escaped.replace(/\s+/g, ' ').trim();
}

export function validateContactInput(rawBody: unknown): {
  valid: boolean;
  errors: ValidationErrors;
  data?: SanitizedContactData;
  isSpam?: boolean;
} {
  if (!rawBody || typeof rawBody !== 'object') {
    return {
      valid: false,
      errors: { message: 'Invalid request payload.' },
    };
  }

  const body = rawBody as Record<string, unknown>;
  const honeypot = typeof body.honeypot === 'string' ? body.honeypot.trim() : '';
  if (honeypot.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: { spam: 'Automated submission rejected.' },
    };
  }

  if (typeof body.formLoadedAt === 'number' && Number.isFinite(body.formLoadedAt)) {
    const elapsedMs = Date.now() - body.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < 1500) {
      return {
        valid: false,
        isSpam: true,
        errors: { spam: 'Please take a moment before submitting the form.' },
      };
    }
  }

  const fullName = sanitizeText(body.fullName);
  const email = sanitizeText(body.email).toLowerCase();
  const subject = sanitizeText(body.subject);
  const message = sanitizeText(body.message, true);

  const errors: ValidationErrors = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please provide an email address.';
  } else if (email.length > 160 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { fullName, email, subject, message },
  };
}
