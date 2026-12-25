import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Send, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';
import { MotionSection, SectionHeader } from '../ui/MotionSection';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto-opened' | 'error';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopyFormattedMessage = async () => {
    const text = `To: ${PROFILE.email}\nSubject: ${subject.trim() || 'Portfolio Inquiry'}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setSubmitState('error');
      setErrorMessage('Please fill in your name, email address, and message.');
      return;
    }

    if (PROFILE.contactFormEndpoint.trim()) {
      setSubmitState('submitting');
      try {
        const res = await fetch(PROFILE.contactFormEndpoint.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || 'Portfolio Contact',
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }

        setSubmitState('sent');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setSubmitState('error');
        setErrorMessage('Direct form submission failed. You can use the mailto or copy-email options.');
      }
      return;
    }

    // Working mailto fallback when no external form endpoint is configured
    const mailtoUrl = buildMailtoHref();
    window.location.href = mailtoUrl;
    setSubmitState('mailto-opened');
  };

  return (
    <MotionSection id="contact">
      <SectionHeader
        eyebrow="Contact"
        title={PROFILE.contact.heading}
        description={PROFILE.contact.description}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="surface-card rounded-2xl p-6">
            <p className="font-mono text-xs tracking-[0.14em] text-zinc-400 uppercase">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2.5 flex items-center gap-2.5 text-base font-medium text-zinc-100 transition-colors hover:text-blue-300 sm:text-lg"
            >
              <Mail className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="break-all">{PROFILE.email}</span>
            </a>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/20 hover:text-white"
              >
                Open Mail Client
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-zinc-400 uppercase">
              <MapPin className="h-3.5 w-3.5 text-violet-400" />
              Location
            </div>
            <p className="mt-2 text-base font-medium text-zinc-100">
              {PROFILE.location}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {PROFILE.availabilityText}
            </p>

            {PROFILE.githubUrl || PROFILE.linkedinUrl ? (
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/[0.06] pt-4">
                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                ) : null}

                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#080A0F] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-zinc-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#080A0F] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Project collaboration"
                className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#080A0F] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/60 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, project, or engineering topic..."
                className="w-full rounded-xl border border-white/10 bg-[#080A0F] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-blue-500/60 focus:outline-none"
              />
            </div>

            {submitState === 'error' && errorMessage ? (
              <p role="alert" className="mt-3 text-xs text-amber-300">
                {errorMessage}
              </p>
            ) : null}

            {submitState === 'sent' ? (
              <p role="status" className="mt-3 text-xs text-blue-300">
                Message submitted successfully. Thank you for reaching out.
              </p>
            ) : null}

            {submitState === 'mailto-opened' ? (
              <div
                role="status"
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-500/25 bg-blue-500/[0.08] px-3.5 py-2.5 text-xs text-blue-200"
              >
                <span>
                  Prepared your email draft in your default mail client.
                </span>
                <button
                  type="button"
                  onClick={handleCopyFormattedMessage}
                  className="inline-flex items-center gap-1.5 rounded-md border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 font-mono text-[11px] text-blue-100 hover:bg-blue-500/25"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied Draft
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-zinc-500">
                {PROFILE.contactFormEndpoint
                  ? 'Submits directly via configured endpoint.'
                  : 'Opens pre-filled email draft to rkrevanth295@gmail.com.'}
              </p>
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </MotionSection>
  );
}
