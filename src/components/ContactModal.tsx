import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  email: string;
}

const PROJECT_TYPES = [
  'UI/UX Design',
  'Full-Stack Web App',
  'Redesign / Audit',
  'Internship / Role',
];

export function ContactModal({ open, onClose, email }: ContactModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const gmailHref = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent(
    `[Portfolio Inquiry] ${projectType}${name ? ` — ${name}` : ''}`
  )}&body=${encodeURIComponent(
    message
      ? `Hi Alok,\n\n${message}\n\nBest,\n${name || ''}${senderEmail ? ` (${senderEmail})` : ''}`
      : `Hi Alok,\n\nI'd love to discuss a ${projectType} opportunity.`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          _replyto: senderEmail,
          project_type: projectType,
          _subject: `[Portfolio Inquiry] ${projectType} — ${name}`,
          _template: 'table',
          _captcha: 'false',
          message,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === 'false') {
        const msg = String(data?.message || '');
        if (msg.toLowerCase().includes('activation')) {
          throw new Error(
            'Form activation pending — check aloksharma.dev0@gmail.com for the Activate link, or send directly via Gmail below.'
          );
        }
        throw new Error(msg || 'Unable to deliver right now.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(
        err?.message || 'Could not reach form service. You can send directly via Gmail below.'
      );
    } finally {
      setSending(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setName('');
    setSenderEmail('');
    setMessage('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={resetAndClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) resetAndClose();
      }}
      aria-labelledby="contact-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-[#141413]/15 bg-[#FAF8F3] text-[#141413] p-0 shadow-2xl overflow-hidden"
    >
      <div className="flex max-h-[88vh] flex-col">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#141413]/10 bg-[#F4F1EA]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#B85D3B]">
              Get in touch
            </span>
            <h2 id="contact-modal-title" className="text-xl font-bold mt-0.5">
              Start a conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="p-2 rounded-lg border border-[#141413]/15 text-[#141413] hover:bg-[#E9E4D8] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-5">
          {/* Direct Email & Gmail Row */}
          <div className="p-3.5 rounded-xl bg-[#F4F1EA] border border-[#141413]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] font-mono text-[#57534E] block">Direct Email</span>
              <span className="text-sm font-medium text-[#141413] truncate block">{email}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#141413]/12 text-xs font-medium text-[#141413] hover:bg-[#E9E4D8] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2F5E4E]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Gmail</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-[#2F5E4E]/10 border border-[#2F5E4E]/25 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#141413]">
                <Check className="w-4 h-4 text-[#2F5E4E]" aria-hidden="true" />
                <span>Message delivered to {email}</span>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Thanks for reaching out! Your inquiry has been sent directly to Alok’s inbox and he’ll reply to <strong>{senderEmail}</strong> shortly.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-[#B85D3B]/10 border border-[#B85D3B]/30 text-xs text-[#141413] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#B85D3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p>{errorMsg}</p>
                    <a
                      href={gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#B85D3B] hover:underline"
                    >
                      <span>Open pre-filled in Gmail</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div>
                <span className="block text-xs font-medium text-[#57534E] mb-2">
                  What are you looking to build?
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        projectType === type
                          ? 'bg-[#141413] text-[#FAF8F3] border-[#141413]'
                          : 'bg-white text-[#57534E] border-[#141413]/12 hover:text-[#141413]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rohan Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#141413]/15 text-sm text-[#141413] focus:border-[#B85D3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-[#141413]/15 text-sm text-[#141413] focus:border-[#B85D3B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Project Brief / Message *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share a quick overview, timeline, or role details..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#141413]/15 text-sm text-[#141413] focus:border-[#B85D3B] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 rounded-full border border-[#141413]/15 text-xs font-medium text-[#57534E] hover:text-[#141413] hover:bg-[#E9E4D8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#141413] text-[#FAF8F3] text-xs font-medium hover:bg-[#B85D3B] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
