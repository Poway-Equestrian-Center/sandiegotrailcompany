'use client';

import { useState, type FormEvent } from 'react';

import { css } from '~/lib/css';

const fieldWrap = 'flex flex-col gap-2';
const labelStyle = css('font-size:13px;letter-spacing:0.05em;color:#3b2314;font-weight:500;');
const inputStyle = css(
  'width:100%;background-color:#ffffff;border:1px solid rgba(59,35,20,0.18);border-radius:6px;padding:12px 14px;font-size:15px;color:#2c2c2c;font-family:inherit;'
);

/**
 * Contact form, ported from src/pages/contact.astro and its inline script. Same fields, same web3forms
 * endpoint, same messages, and the same { event: 'contact_form_submit' } dataLayer push on success.
 * Without JavaScript the form still posts to web3forms directly (method/action are kept).
 */
export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [result, setResult] = useState<{ message: string; ok: boolean } | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // If the access key hasn't been set yet, don't attempt a submission.
    if (String(data.get('access_key') || '').indexOf('REPLACE_WITH_YOUR') === 0) {
      setResult({
        message: 'This form isn’t connected yet. Please email ride@powayequestriancenter.com or call 858-748-6441.',
        ok: false,
      });
      return;
    }

    setSending(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = await response.json();
      if (json.success) {
        form.reset();
        setResult({ message: 'Thanks — your message is on its way. We’ll be in touch soon.', ok: true });
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'contact_form_submit' });
      } else {
        setResult({
          message: json.message || 'Something went wrong. Please try again or email us directly.',
          ok: false,
        });
      }
    } catch {
      setResult({ message: 'Network error. Please try again, or email ride@powayequestriancenter.com.', ok: false });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      id="contact-form"
      action="https://api.web3forms.com/submit"
      method="POST"
      className="flex flex-col gap-6"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="New inquiry from San Diego Trail Company website" />
      <input type="hidden" name="from_name" value="San Diego Trail Company Website" />
      {/* Honeypot spam trap (hidden from humans) */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        <div className={fieldWrap}>
          <label htmlFor="name" style={labelStyle}>
            Name *
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" style={inputStyle} />
        </div>
        <div className={fieldWrap}>
          <label htmlFor="email" style={labelStyle}>
            Email *
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" style={inputStyle} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className={fieldWrap}>
          <label htmlFor="phone" style={labelStyle}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" style={inputStyle} />
        </div>
        <div className={fieldWrap}>
          <label htmlFor="interest" style={labelStyle}>
            I'm interested in
          </label>
          <select id="interest" name="interest" style={inputStyle}>
            <option>General inquiry</option>
            <option>Trail ride (Ride &amp; Learn)</option>
            <option>Ranch stay or event (Stay &amp; Celebrate)</option>
            <option>Give &amp; Support</option>
          </select>
        </div>
      </div>

      <div className={fieldWrap}>
        <label htmlFor="message" style={labelStyle}>
          Message *
        </label>
        <textarea id="message" name="message" rows={6} required style={{ ...inputStyle, resize: 'vertical' }} />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          id="contact-submit"
          disabled={sending}
          className="inline-flex items-center justify-center px-10 rounded-full transition-all hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            backgroundColor: '#c49a3c',
            color: '#3b2314',
            fontSize: '13px',
            fontWeight: 500,
            height: '48px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {sending ? 'Sending…' : 'Send Message'}
        </button>
        <span style={{ fontSize: '12px', color: 'rgba(44,44,44,0.6)' }}>
          We'll only use your details to reply to your inquiry.
        </span>
      </div>

      {/* Inline result message */}
      <p
        id="contact-result"
        role="status"
        aria-live="polite"
        className={result ? undefined : 'hidden'}
        style={{ fontSize: '15px', color: result ? (result.ok ? '#3b2314' : '#a23b2c') : undefined }}
      >
        {result?.message}
      </p>
    </form>
  );
}
