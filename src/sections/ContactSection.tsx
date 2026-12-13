import {
  AlertCircle,
  ArrowDownToLine,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolio';

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mailtoDraftUrl, setMailtoDraftUrl] = useState<string | null>(null);
  const [gmailDraftUrl, setGmailDraftUrl] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  // Sync aria-invalid, aria-describedby error linking, and non-UserInvalid browser fallback
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<
      HTMLInputElement | HTMLTextAreaElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: number | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const label = el.labels?.[0]?.textContent?.trim();
      window.clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announceTimer = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = `${label ? `${label}: ` : ''}${errorEl.textContent?.trim() ?? ''}`;
        }
      }, 450);
    };

    const syncField = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      if (el.name === 'company_website') return;

      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((el) => {
      if (el.name !== 'company_website') {
        el.setAttribute('aria-invalid', 'false');
      }
    });

    const onBlur = (e: FocusEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
      }
      syncField(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) {
          const valid = target.validity.valid;
          target.classList.toggle('user-invalid-fallback', !valid);
          target.classList.toggle('user-valid-fallback', valid);
        }
      }
      if (target.hasAttribute('aria-invalid')) {
        syncField(target, false);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        target.classList.add('user-invalid-fallback');
        target.classList.remove('user-valid-fallback');
      }
      announced.add(target);
      syncField(target, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.candidate.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const honeypot = String(data.get('company_website') ?? '').trim();
    if (honeypot.length > 0) {
      // Quietly ignore automated spam bot submissions
      return;
    }

    const name = String(data.get('name') ?? '').trim();
    const senderEmail = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const body = `Name: ${name}\nReply-To: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:${portfolioData.candidate.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      portfolioData.candidate.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMailtoDraftUrl(mailto);
    setGmailDraftUrl(gmailUrl);
    setFormNotice(
      `Your message draft to ${portfolioData.candidate.email} is ready. Choose your default mail app or open directly in Gmail web below.`
    );
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="border-b border-[#243044]/70 py-16 sm:py-24">
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
            Contact
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.contact.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
            {portfolioData.contact.supportingText}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#243044] bg-[#111827] p-6">
              <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
                Direct Channels
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#243044] bg-[#0B1120] p-3.5">
                  <a
                    href={`mailto:${portfolioData.candidate.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#F8FAFC] hover:text-[#60A5FA]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span className="truncate">{portfolioData.candidate.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#243044] bg-[#111827] px-2.5 font-['JetBrains_Mono'] text-[11px] text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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

                <a
                  href={portfolioData.candidate.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#243044] bg-[#0B1120] p-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                    <span className="truncate">LinkedIn · linkedin.com/in/k-niharika-</span>
                  </span>
                </a>

                <a
                  href={portfolioData.candidate.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#243044] bg-[#0B1120] p-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <GitHubIcon className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span className="truncate">GitHub · github.com/Niharika212006</span>
                  </span>
                </a>

                <a
                  href={portfolioData.candidate.resumeUrl}
                  download={portfolioData.candidate.resumeFileName}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#60A5FA] px-4 py-2.5 text-sm font-semibold text-[#080C16] transition-colors hover:bg-[#93C5FD]"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Accessible Validated Email Composer Form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#243044] bg-[#111827] p-6 sm:p-8"
            >
              <div className="mb-5">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
                  Compose a Message
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Validates your message and opens a pre-addressed email draft to{' '}
                  <span className="font-['JetBrains_Mono'] text-[#CBD5E1]">
                    {portfolioData.candidate.email}
                  </span>
                  .
                </p>
              </div>

              {/* Honeypot field hidden from human users */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="company_website">Leave this blank</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[#E2E8F0]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Your name"
                    data-error="contact-name-error"
                    className="field-control"
                  />
                  <div id="contact-name-error" className="field-error-msg">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter your name (at least 2 characters).</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[#E2E8F0]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    data-error="contact-email-error"
                    className="field-control"
                  />
                  <div id="contact-email-error" className="field-error-msg">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Enter an email address in the format you@example.com.</span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-medium text-[#E2E8F0]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  placeholder="Internship opportunity, AI/ML collaboration, or project inquiry"
                  data-error="contact-subject-error"
                  className="field-control"
                />
                <div id="contact-subject-error" className="field-error-msg">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a brief subject line.</span>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[#E2E8F0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  placeholder="Share context about the role, project, or collaboration..."
                  data-error="contact-message-error"
                  className="field-control resize-y"
                />
                <div id="contact-message-error" className="field-error-msg">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a message of at least 10 characters.</span>
                </div>
              </div>

              {formNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#60A5FA]/40 bg-[#60A5FA]/10 p-3.5 text-xs leading-relaxed text-[#DBEAFE]"
                >
                  <p>{formNotice}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4">
                    {mailtoDraftUrl && (
                      <a
                        href={mailtoDraftUrl}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#93C5FD] underline underline-offset-4 hover:text-[#F8FAFC]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in Mail App</span>
                      </a>
                    )}
                    {gmailDraftUrl && (
                      <a
                        href={gmailDraftUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#C4B5FD] underline underline-offset-4 hover:text-[#F8FAFC]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Compose in Gmail Web</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#60A5FA] px-5 py-2.5 text-sm font-semibold text-[#080C16] transition-colors hover:bg-[#93C5FD]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                <span className="font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                  Opens mail client · Direct to candidate
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
