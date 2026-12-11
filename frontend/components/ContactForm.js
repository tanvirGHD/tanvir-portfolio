'use client';
import { useState } from 'react';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

export function Contact({ me }) {
  const [msg, setMsg] = useState('');
  async function send(e) {
    e.preventDefault(); const form = e.target; setMsg('Sending…');
    const r = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) }).catch(() => null);
    if (r?.ok) { form.reset(); setMsg('Message sent.'); } else setMsg('Not sent. Please email me directly.');
  }
  return <div className="split contact-layout">
    <div className="contact-details">
      {me.location && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(me.location)}`} target="_blank" rel="noreferrer"><span><FiMapPin /></span><div><small>Location</small><b>{me.location}</b></div></a>}
      {me.phone && <a href={'tel:' + me.phone}><span><FiPhone /></span><div><small>Phone</small><b>{me.phone}</b></div></a>}
      {me.email && <a href={'mailto:' + me.email}><span><FiMail /></span><div><small>Email</small><b>{me.email}</b></div></a>}
    </div>
    <form onSubmit={send}>
      <div className="form-grid"><input name="name" placeholder="Your name" aria-label="Your name" required /><input name="email" type="email" placeholder="Email address" aria-label="Email" required /></div>
      <textarea name="message" rows="5" placeholder="Tell me about your project" aria-label="Message" required />
      <button className="btn">Send message</button><p role="status">{msg}</p>
    </form>
  </div>;
}
