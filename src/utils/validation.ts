import type { ContactFormErrors, ContactFormValues } from '@/types/portfolio';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please provide a clear subject (at least 3 characters).';
  } else if (subject.length > 160) {
    errors.subject = 'Subject must be 160 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return errors;
}
