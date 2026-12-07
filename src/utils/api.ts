import type { ContactApiResponse, ContactFormValues } from '@/types/portfolio';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export interface ContactServiceStatus {
  reachable: boolean;
  emailConfigured: boolean;
  mode: 'smtp' | 'validated-only' | 'offline';
}

export async function fetchContactServiceStatus(): Promise<ContactServiceStatus> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact/status`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return { reachable: false, emailConfigured: false, mode: 'offline' };
    }
    const payload = (await response.json()) as {
      emailConfigured?: boolean;
      mode?: 'smtp' | 'validated-only';
    };
    return {
      reachable: true,
      emailConfigured: Boolean(payload.emailConfigured),
      mode: payload.mode ?? 'validated-only',
    };
  } catch {
    return { reachable: false, emailConfigured: false, mode: 'offline' };
  }
}

export async function submitContactInquiry(
  values: ContactFormValues,
  formLoadedAt: number
): Promise<{ status: number; data: ContactApiResponse }> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      honeypot: values.honeypot,
      formLoadedAt,
    }),
  });

  const data = (await response.json()) as ContactApiResponse;
  return { status: response.status, data };
}
