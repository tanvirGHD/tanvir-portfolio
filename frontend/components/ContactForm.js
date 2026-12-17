'use client';
import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from 'react-icons/fi';

export function Contact({ me }) {
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  async function send(event) {
    event.preventDefault();
    const form = event.target;
    setSending(true);
    setMsg('Sending…');
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    }).catch(() => null);
    setSending(false);
    if (response?.ok) { form.reset(); setMsg('Message sent — thank you. I will reply soon.'); }
    else setMsg('Not sent. Please email me directly' + (me.email ? ` at ${me.email}.` : '.'));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="contact-layout">
      <div className="contact-details">
        {me.email && (
          <div className="contact-row">
            <span className="mono">Email</span>
            <span className="email-copy">
              <a href={`mailto:${me.email}`}>{me.email}</a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              </button>
              <span className="sr-only" role="status">{copied ? 'Email copied' : ''}</span>
            </span>
          </div>
        )}
        {me.phone && (
          <div className="contact-row">
            <span className="mono">Phone</span>
            <a href={'tel:' + me.phone.replace(/\s/g, '')}>{me.phone}</a>
          </div>
        )}
        {me.location && (
          <div className="contact-row">
            <span className="mono">Location</span>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(me.location)}`}
              target="_blank" rel="noreferrer">
              {me.location} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        )}
        <p className="contact-note">
          Tell me what you are building — a store, a site, or a full product —
          and where it needs to go next.
        </p>
      </div>

      <form onSubmit={send} className="contact-form">
        <div className="form-grid">
          <label className="field">
            <span>Your name</span>
            <input name="name" placeholder="Your name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email address</span>
            <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
        </div>
        <label className="field">
          <span>Project details</span>
          <textarea name="message" rows="5" placeholder="Tell me about your project" required />
        </label>
        <button className="btn" type="submit" disabled={sending}>
          <FiSend aria-hidden="true" /> {sending ? 'Sending…' : 'Send message'}
        </button>
        <p className="form-status" role="status" aria-live="polite">{msg}</p>
      </form>
    </div>
  );
}
