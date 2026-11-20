import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  PROFILE,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_PATH,
  SERVICES,
} from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';
import LocationMap from './LocationMap';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(80, 'Name must be 80 characters or fewer.')
    .required('Full name is required.'),
  email: Yup.string()
    .trim()
    .email('Enter a valid email address (for example, name@company.com).')
    .required('Email address is required.'),
  subject: Yup.string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(120, 'Subject must be 120 characters or fewer.')
    .required('Please provide a brief subject.'),
  message: Yup.string()
    .trim()
    .min(15, 'Message must be at least 15 characters.')
    .max(1500, 'Message must be 1500 characters or fewer.')
    .required('Please enter your message.'),
});

export default function ServicesAndContact() {
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formik = useFormik<ContactFormValues>({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    validationSchema: contactValidationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: (values, { setSubmitting }) => {
      setSubmittedValues({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setSubmitting(false);
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await triggerResumeDownload();
  };

  const handleReset = () => {
    formik.resetForm();
    setSubmittedValues(null);
  };

  const activeMailValues = submittedValues ?? formik.values;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    activeMailValues.subject.trim() ||
      `Portfolio Inquiry from ${activeMailValues.name.trim() || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    `Name: ${activeMailValues.name.trim()}\nEmail: ${activeMailValues.email.trim()}\n\n${activeMailValues.message.trim()}`
  )}`;

  const getFieldState = (field: keyof ContactFormValues) => {
    const isTouched = Boolean(formik.touched[field]);
    const errorMsg = formik.errors[field];
    const hasError = isTouched && Boolean(errorMsg);
    const isValid = isTouched && !errorMsg && formik.values[field].trim().length > 0;
    return { hasError, isValid, errorMsg };
  };

  const nameState = getFieldState('name');
  const emailState = getFieldState('email');
  const subjectState = getFieldState('subject');
  const messageState = getFieldState('message');

  const inputBaseClass =
    'mt-1.5 block w-full rounded-lg border bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 transition-colors';

  const getBorderClass = (hasError: boolean, isValid: boolean) => {
    if (hasError) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500/20 dark:border-red-400';
    }
    if (isValid) {
      return 'border-emerald-600 focus:border-emerald-600 focus:ring-emerald-600/20 dark:border-emerald-500';
    }
    return 'border-[var(--border-strong)] focus:border-blue-600 focus:ring-blue-600/20';
  };

  return (
    <>
      {/* Section 05: Services */}
      <section
        id="services"
        className="bg-[var(--bg-page)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-text)]">05. Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
              How I support engineering teams &amp; organizations
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-6 sm:p-7 transition-colors duration-200"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--text-muted)]">
                  {service.deliverables}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06: Contact */}
      <section
        id="contact"
        className="bg-[var(--bg-subtle)] py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-text)]">06. Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl [text-wrap:balance]">
              Connect for engineering, training &amp; ICT opportunities
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Available for full-time software engineering roles, technical bootcamp instruction,
              cloud consulting, and ICT advisory in Nairobi or remote.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Details, Interactive Google Map & Recruiter CV Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-5 transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block text-sm text-[var(--accent-text)] hover:underline truncate"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="mt-0.5 block font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--accent-text)] tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                {/* Interactive Google Maps Platform View */}
                <div className="border-t border-[var(--border-subtle)] pt-5">
                  <LocationMap />
                </div>
              </div>

              {/* Direct Resume Download Box */}
              <div className="rounded-2xl border border-slate-800 bg-[#040B14] p-6 sm:p-7 text-white">
                <p className="font-display text-base font-bold">Recruiter Quick Access</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Download Thomas Kazungu Kenga&apos;s complete CV as a print-ready PDF document.
                </p>
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  onClick={handleDownload}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Column: Formik + Yup Validated Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={formik.handleSubmit}
                noValidate
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 transition-colors duration-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Send a Direct Message
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Validated in real time — fill in your details to prepare an email to{' '}
                      {PROFILE.email}.
                    </p>
                  </div>

                  {(formik.dirty || submittedValues) && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] shrink-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name Field */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      {nameState.isValid && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Valid</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formik.values.name}
                      onChange={(e) => {
                        formik.handleChange(e);
                        if (submittedValues) setSubmittedValues(null);
                      }}
                      onBlur={formik.handleBlur}
                      placeholder="Jane Doe"
                      aria-invalid={nameState.hasError}
                      aria-describedby={nameState.hasError ? 'contact-name-error' : undefined}
                      className={`${inputBaseClass} ${getBorderClass(
                        nameState.hasError,
                        nameState.isValid
                      )}`}
                    />
                    {nameState.hasError && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{nameState.errorMsg}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Your Email <span className="text-red-500">*</span>
                      </label>
                      {emailState.isValid && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Valid</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formik.values.email}
                      onChange={(e) => {
                        formik.handleChange(e);
                        if (submittedValues) setSubmittedValues(null);
                      }}
                      onBlur={formik.handleBlur}
                      placeholder="recruiter@company.com"
                      aria-invalid={emailState.hasError}
                      aria-describedby={emailState.hasError ? 'contact-email-error' : undefined}
                      className={`${inputBaseClass} ${getBorderClass(
                        emailState.hasError,
                        emailState.isValid
                      )}`}
                    />
                    {emailState.hasError && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{emailState.errorMsg}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject Field */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Subject <span className="text-red-500">*</span>
                    </label>
                    {subjectState.isValid && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        <span>Valid</span>
                      </span>
                    )}
                  </div>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formik.values.subject}
                    onChange={(e) => {
                      formik.handleChange(e);
                      if (submittedValues) setSubmittedValues(null);
                    }}
                    onBlur={formik.handleBlur}
                    placeholder="Software Engineering / Training Opportunity"
                    aria-invalid={subjectState.hasError}
                    aria-describedby={subjectState.hasError ? 'contact-subject-error' : undefined}
                    className={`${inputBaseClass} ${getBorderClass(
                      subjectState.hasError,
                      subjectState.isValid
                    )}`}
                  />
                  {subjectState.hasError && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{subjectState.errorMsg}</span>
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                      {formik.values.message.trim().length} / 1500
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formik.values.message}
                    onChange={(e) => {
                      formik.handleChange(e);
                      if (submittedValues) setSubmittedValues(null);
                    }}
                    onBlur={formik.handleBlur}
                    placeholder="Share details about the role, project scope, or training program (minimum 15 characters)..."
                    aria-invalid={messageState.hasError}
                    aria-describedby={messageState.hasError ? 'contact-message-error' : undefined}
                    className={`${inputBaseClass} ${getBorderClass(
                      messageState.hasError,
                      messageState.isValid
                    )}`}
                  />
                  {messageState.hasError && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{messageState.errorMsg}</span>
                    </p>
                  )}
                </div>

                {formik.submitCount > 0 && !formik.isValid && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-800 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Please fix the highlighted fields above before preparing your inquiry.
                    </span>
                  </div>
                )}

                {submittedValues && (
                  <div
                    role="status"
                    className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-slate-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-slate-200"
                  >
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Inquiry validated and ready for {PROFILE.email}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Click below to launch your default email client with your message pre-filled,
                      or copy {PROFILE.email} directly.
                    </p>
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formik.isSubmitting}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 dark:hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Prepare Inquiry</span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="text-xs font-semibold text-[var(--accent-text)] hover:underline underline-offset-4"
                  >
                    Or email directly
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
