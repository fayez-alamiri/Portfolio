import { useState } from 'react';
import { useApp } from '../context/AppContext';
import socialsData from '../data/socials.json';
import Reveal from './Reveal';
import SocialIcon from './SocialIcon';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section combining social platform links (from src/data/socials.json,
 * including direct mailto: link) and an AJAX contact form powered by FormSubmit.co.
 * Requests only email and message as specified.
 */
export default function ContactSection() {
  const { t, isRtl } = useApp();

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const platforms = Array.isArray(socialsData.platforms)
    ? socialsData.platforms
    : [];
  const recipientEmail = socialsData.contactEmail || 'fayez.h.alamiri@gmail.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldError('');

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFieldError(t.contact.validationEmail);
      return;
    }

    if (trimmedMessage.length < 10) {
      setFieldError(t.contact.validationMessage);
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: 'New Portfolio Contact Message',
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`FormSubmit returned status ${response.status}`);
      }

      setStatus('success');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100svh-4.35rem)] scroll-mt-2 items-center border-t border-sky-900/10 py-14 sm:py-20 dark:border-sky-400/10"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal className="max-w-2xl">
          <span className="font-mono text-lg font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {t.contact.eyebrow}
          </span>
          <h2 className="font-heading mt-2 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl dark:text-white">
            {t.contact.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300/85">
            {t.contact.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Social Platforms Column (Loaded from src/data/socials.json) */}
          <Reveal
            delay={100}
            className="flex flex-col justify-between rounded-3xl border border-sky-900/12 bg-white/90 p-6 shadow-lg shadow-sky-950/5 sm:p-8 lg:col-span-5 dark:border-sky-400/15 dark:bg-[#08152e]/90 dark:shadow-black/30"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0a192f] dark:text-white">
                {t.contact.platformsTitle}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300/80">
                {t.contact.platformsSubtitle}
              </p>

              <ul className="mt-6 space-y-3">
                {platforms.map((platform) => {
                  const isMailto = platform.url.startsWith('mailto:');
                  return (
                    <li key={platform.id}>
                      <a
                        href={platform.url}
                        target={isMailto ? undefined : '_blank'}
                        rel={isMailto ? undefined : 'noopener noreferrer'}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-sky-900/10 bg-slate-50/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:bg-sky-50/90 hover:shadow-md hover:shadow-sky-500/10 active:translate-y-0 active:scale-[0.98] dark:border-sky-400/15 dark:bg-[#0c1d3d]/75 dark:hover:border-sky-400/50 dark:hover:bg-[#132c59]/85"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600/10 text-sky-700 transition-colors duration-200 group-hover:bg-sky-600 group-hover:text-white dark:bg-sky-400/15 dark:text-sky-300 dark:group-hover:bg-sky-500 dark:group-hover:text-white">
                            <SocialIcon name={platform.icon} className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0a192f] dark:text-white">
                              {platform.name}
                            </p>
                            <p
                              dir="ltr"
                              className="truncate font-mono text-xs text-slate-500 dark:text-slate-300/80"
                            >
                              {platform.handle}
                            </p>
                          </div>
                        </div>

                        <svg
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:text-sky-600 dark:text-slate-400 dark:group-hover:text-sky-300 ${
                            isRtl
                              ? 'rotate-180 group-hover:-translate-x-1'
                              : 'group-hover:translate-x-1'
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Direct Email Contact Form (FormSubmit.co) */}
          <Reveal
            delay={200}
            className="rounded-3xl border border-sky-900/12 bg-white/90 p-6 shadow-lg shadow-sky-950/5 sm:p-8 lg:col-span-7 dark:border-sky-400/15 dark:bg-[#08152e]/90 dark:shadow-black/30"
          >
            <h3 className="font-heading text-xl font-bold text-[#0a192f] dark:text-white">
              {t.contact.formTitle}
            </h3>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Hidden honeypot input for anti-spam protection */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Email Field */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#0a192f] dark:text-slate-200"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldError) setFieldError('');
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-2xl border border-sky-900/15 bg-slate-50 px-4 py-3.5 text-sm text-[#0a192f] placeholder-slate-400 transition-all duration-200 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/15 dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-white dark:placeholder-slate-400/75 dark:focus:border-sky-400 dark:focus:bg-[#0c1d3d] dark:focus:ring-sky-400/15"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-[#0a192f] dark:text-slate-200"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldError) setFieldError('');
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full resize-y rounded-2xl border border-sky-900/15 bg-slate-50 px-4 py-3.5 text-sm text-[#0a192f] placeholder-slate-400 transition-all duration-200 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky-500/15 dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-white dark:placeholder-slate-400/75 dark:focus:border-sky-400 dark:focus:bg-[#0c1d3d] dark:focus:ring-sky-400/15"
                />
              </div>

              {/* Validation Error Alert */}
              {fieldError && (
                <p
                  role="alert"
                  className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-800 dark:text-amber-300"
                >
                  {fieldError}
                </p>
              )}

              {/* Submission Success Alert */}
              {status === 'success' && (
                <div
                  role="status"
                  className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-200"
                >
                  <p className="font-semibold">{t.contact.successTitle}</p>
                  <p className="mt-1 opacity-90">{t.contact.successBody}</p>
                </div>
              )}

              {/* Submission Error Alert */}
              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-900 dark:text-rose-200"
                >
                  <p className="font-semibold">{t.contact.errorTitle}</p>
                  <p className="mt-1 opacity-90">{t.contact.errorBody}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600 hover:shadow-xl hover:shadow-sky-500/30 active:translate-y-0 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-65 dark:from-sky-500 dark:to-blue-600"
              >
                {status === 'submitting' ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z"
                      />
                    </svg>
                    <span>{t.contact.sendingButton}</span>
                  </>
                ) : (
                  <>
                    <span>{t.contact.submitButton}</span>
                    <svg
                      className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
