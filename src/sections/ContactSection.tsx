import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { usePortfolioContent } from '@/context/PortfolioContentContext';
import type { ContactFormErrors, ContactFormValues } from '@/types/portfolio';
import {
  type ContactServiceStatus,
  fetchContactServiceStatus,
  submitContactInquiry,
} from '@/utils/api';
import { validateContactForm } from '@/utils/validation';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | {
      status: 'success';
      mode: 'smtp' | 'validated-only';
      message: string;
      referenceId?: string;
    }
  | { status: 'error'; message: string };

export function ContactSection() {
  const {
    content: { personalInfo: PERSONAL_INFO },
  } = usePortfolioContent();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [serviceStatus, setServiceStatus] = useState<ContactServiceStatus | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    let mounted = true;
    fetchContactServiceStatus().then((status) => {
      if (mounted) setServiceStatus(status);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === 'string' && customEvent.detail.trim()) {
        setValues((prev) => ({ ...prev, subject: customEvent.detail }));
        setErrors((prev) => ({ ...prev, subject: undefined }));
      }
    };
    window.addEventListener('prefill-contact-subject', handlePrefill);
    return () => window.removeEventListener('prefill-contact-subject', handlePrefill);
  }, []);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status === 'error' || submitState.status === 'success') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setSubmitState({ status: 'submitting' });

    try {
      const { status, data } = await submitContactInquiry(values, formLoadedAtRef.current);

      if (!data.success) {
        if (data.errors) {
          setErrors({
            fullName: data.errors.fullName,
            email: data.errors.email,
            subject: data.errors.subject,
            message: data.errors.message,
          });
        }
        setSubmitState({
          status: 'error',
          message:
            status === 429
              ? data.message
              : data.message || 'Unable to process your inquiry right now.',
        });
        return;
      }

      setValues(INITIAL_VALUES);
      formLoadedAtRef.current = Date.now();
      setSubmitState({
        status: 'success',
        mode: data.mode ?? 'validated-only',
        message: data.message,
        referenceId: data.referenceId,
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'The backend contact server is currently unreachable. This form is frontend-validated and ready, so please reach out directly via phone or email in the meantime.',
      });
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Md. Awal Howlader"
      className="relative overflow-hidden bg-[#071426] py-20 text-white sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-[440px] w-[440px] rounded-full bg-[#3987FF]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Contact & Inquiries"
            heading="Let's Connect."
            emphasis="Let's Create Opportunities."
            subtitle="Reach out directly for training guidance, academic ICT inquiries, web design collaboration, or mentorship at NexGen Tech Computer Training Centre, Jashore."
            theme="dark"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/85 p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
                    Direct Channels
                  </p>
                  <BrandLogo size="sm" />
                </div>

                <div className="mt-6 space-y-5">
                  {/* Phone */}
                  <div className="flex items-start gap-4 border-b border-[#AAB7C8]/12 pb-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3987FF]/45 bg-[#071426] text-[#3987FF]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AAB7C8]">
                        Phone
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">
                        {PERSONAL_INFO.phoneDisplay}
                      </p>
                      <a
                        href={PERSONAL_INFO.phoneHref}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#3987FF] transition-colors hover:text-[#EAF3FF]"
                      >
                        <span>Click to Call</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 border-b border-[#AAB7C8]/12 pb-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3987FF]/45 bg-[#071426] text-[#3987FF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AAB7C8]">
                        Email
                      </p>
                      <p className="mt-1 break-all text-base font-semibold text-white">
                        {PERSONAL_INFO.email}
                      </p>
                      <a
                        href={PERSONAL_INFO.emailHref}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#3987FF] transition-colors hover:text-[#EAF3FF]"
                      >
                        <span>Send Direct Email</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4 border-b border-[#AAB7C8]/12 pb-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3987FF]/45 bg-[#071426] text-[#3987FF]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AAB7C8]">
                        Training Centre Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#EAF3FF]">
                        {PERSONAL_INFO.address}
                      </p>
                    </div>
                  </div>

                  {/* Website & Facebook */}
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                    <a
                      href={PERSONAL_INFO.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between border border-[#AAB7C8]/25 bg-[#071426] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-[#3987FF] hover:bg-[#153E75]/45"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                        Website
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#AAB7C8]" aria-hidden="true" />
                    </a>

                    <a
                      href={PERSONAL_INFO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between border border-[#AAB7C8]/25 bg-[#071426] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-[#3987FF] hover:bg-[#153E75]/45"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#AAB7C8]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Send a message"
                className="glass-navy-card border border-[#AAB7C8]/20 p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AAB7C8]/15 pb-5">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                      Send an Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#AAB7C8]">
                      All fields are validated both client-side and server-side.
                    </p>
                  </div>

                  {serviceStatus && (
                    <span
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        serviceStatus.emailConfigured
                          ? 'border-[#3987FF]/45 bg-[#3987FF]/15 text-[#EAF3FF]'
                          : serviceStatus.reachable
                            ? 'border-[#AAB7C8]/30 bg-[#071426]/80 text-[#AAB7C8]'
                            : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                      }`}
                    >
                      <Info className="h-3 w-3" aria-hidden="true" />
                      {serviceStatus.emailConfigured
                        ? 'SMTP Delivery Active'
                        : serviceStatus.reachable
                          ? 'API Ready · SMTP Unconfigured'
                          : 'Frontend-Validated Preview'}
                    </span>
                  )}
                </div>

                {/* Honest status notice when SMTP is not configured or API is offline */}
                {serviceStatus && !serviceStatus.emailConfigured && (
                  <div className="mt-5 flex items-start gap-3 border border-[#3987FF]/30 bg-[#071426]/75 p-4 text-xs leading-relaxed text-[#AAB7C8]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3987FF]"
                      aria-hidden="true"
                    />
                    <p>
                      {serviceStatus.reachable
                        ? 'The Express API is online and validates submissions securely, while automated email forwarding awaits SMTP credentials in the server environment. For immediate replies, please use the click-to-call or email buttons.'
                        : 'Backend server is not running in this preview. Form validation works locally, and direct phone/email links remain active.'}
                    </p>
                  </div>
                )}

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-honeypot">Leave this field empty</label>
                  <input
                    id="contact-honeypot"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAF3FF]"
                    >
                      Full Name <span className="text-[#3987FF]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={`mt-2 w-full border bg-[#071426]/85 px-4 py-3 text-sm text-white placeholder-[#AAB7C8]/45 transition-colors focus:border-[#3987FF] focus:outline-none ${
                        errors.fullName ? 'border-rose-400' : 'border-[#AAB7C8]/25'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 text-xs text-rose-300">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAF3FF]"
                    >
                      Email Address <span className="text-[#3987FF]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-2 w-full border bg-[#071426]/85 px-4 py-3 text-sm text-white placeholder-[#AAB7C8]/45 transition-colors focus:border-[#3987FF] focus:outline-none ${
                        errors.email ? 'border-rose-400' : 'border-[#AAB7C8]/25'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAF3FF]"
                  >
                    Subject <span className="text-[#3987FF]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Training inquiry, ICT guidance, or project discussion"
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className={`mt-2 w-full border bg-[#071426]/85 px-4 py-3 text-sm text-white placeholder-[#AAB7C8]/45 transition-colors focus:border-[#3987FF] focus:outline-none ${
                      errors.subject ? 'border-rose-400' : 'border-[#AAB7C8]/25'
                    }`}
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs text-rose-300">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAF3FF]"
                  >
                    Message <span className="text-[#3987FF]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Write your message or training inquiry here..."
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`mt-2 w-full resize-y border bg-[#071426]/85 px-4 py-3 text-sm text-white placeholder-[#AAB7C8]/45 transition-colors focus:border-[#3987FF] focus:outline-none ${
                      errors.message ? 'border-rose-400' : 'border-[#AAB7C8]/25'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submission Feedback */}
                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">{submitState.message}</p>
                      {submitState.referenceId && (
                        <p className="mt-1 font-mono text-xs text-emerald-200/85">
                          Reference: {submitState.referenceId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 border border-rose-400/45 bg-rose-500/10 p-4 text-sm text-rose-100"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-300"
                      aria-hidden="true"
                    />
                    <p>{submitState.message}</p>
                  </div>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#3987FF] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#153E75] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitState.status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Validating &amp; Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <span className="font-mono text-[11px] text-[#AAB7C8]/75">
                    Protected by rate limiting &amp; validation
                  </span>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
