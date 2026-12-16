import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FolderGit2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../portfolioConfig';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactAndFooter: React.FC = () => {
  const { personal } = PORTFOLIO_CONFIG;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = 'Please enter a subject for your message.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Please correct the highlighted fields before opening your email draft.',
      });
      return;
    }

    const preparedBody = [
      `Name: ${name.trim()}`,
      `Reply-To Email: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${personal.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(preparedBody)}`;

    window.location.href = mailtoHref;

    setStatusMessage({
      type: 'success',
      text: `Your email application has been prepared with a draft addressed to ${personal.email}. Complete sending directly in your email client.`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="relative border-b border-white/10 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
                  Contact
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  Let&apos;s Connect &amp; Collaborate
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  Open to academic discussions, mathematics and AI study
                  collaborations, software project inquiries, and educational
                  opportunities.
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#287BFF]/20 border border-[#287BFF]/40 text-[#00D9FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400">Direct Email</p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="block truncate text-sm sm:text-base font-semibold text-white hover:text-[#00D9FF] transition-colors"
                    >
                      {personal.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#00D9FF] hover:underline"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied to clipboard
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy email address
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#8B5CF6]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">University &amp; City</p>
                    <p className="text-sm font-medium text-white">
                      {personal.university}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {personal.location}
                    </p>
                  </div>
                </div>

                {personal.githubUrl && (
                  <div className="border-t border-white/10 pt-4 flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/15 text-slate-200">
                      <FolderGit2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">GitHub</p>
                      <a
                        href={personal.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#00D9FF] hover:underline"
                      >
                        View GitHub Profile
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#080B16]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00D9FF] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#080B16]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00D9FF] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject)
                        setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Academic collaboration or project inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#080B16]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00D9FF] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-white/15 bg-[#080B16]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00D9FF] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                      statusMessage.type === 'success'
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                        : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-300" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    Submitting validates your message and opens your default
                    email application via{' '}
                    <span className="font-mono text-slate-300">mailto:</span>.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#287BFF] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_28px_rgba(40,123,255,0.35)] transition-all hover:bg-[#1e68e6] focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080B16] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-white/10 pb-8">
            <div className="space-y-1">
              <p className="font-display text-lg font-bold text-white">
                {personal.fullName}
              </p>
              <p className="text-sm text-slate-300">
                BS Mathematics Student
              </p>
              <p className="text-sm text-slate-400">
                Bahauddin Zakariya University, Multan
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 text-sm">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 font-medium text-[#00D9FF] hover:underline"
              >
                <Mail className="h-4 w-4" />
                Email: {personal.email}
              </a>

              {personal.githubUrl && (
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white"
                >
                  <FolderGit2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  GitHub
                </a>
              )}
            </div>
          </div>

          <div className="pt-6 text-center md:text-left text-xs text-slate-400">
            Copyright © 2026 Muhammad Akram. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
};
