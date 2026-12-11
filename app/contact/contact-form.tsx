'use client';

import { useState } from 'react';

const CONTACT_EMAIL = 'asklexiaboutmed@gmail.com';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      setStatus('Thank you! Your question was sent to Lexi.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setStatus(
        `Sorry, something went wrong: ${error instanceof Error ? error.message : 'please try again later.'}`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="la-card mb-8 p-8">
        <div className="mb-6">
          <label className="mb-2 block font-semibold text-[#26394d]">Use this form to:</label>
          <ul className="list-disc list-inside space-y-2 text-[#3f5369]">
            <li>Ask Lexi a question about biology or medicine.</li>
            <li>Suggest a &quot;Myth or Truth&quot; idea.</li>
            <li>Vote for a topic you would love to see next.</li>
          </ul>
        </div>

        <div className="mb-6">
          <label htmlFor="name" className="mb-2 block font-semibold text-[#26394d]">Your Name (optional)</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="la-input"
            placeholder="Your name"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="email" className="mb-2 block font-semibold text-[#26394d]">Your Email (optional)</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="la-input"
            placeholder="your@email.com"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="mb-2 block font-semibold text-[#26394d]">Your Message</label>
          <textarea
            id="message"
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="la-textarea"
            placeholder="Ask your question or share your idea..."
            required
          />
        </div>

        {status && (
          <p className="mb-4 text-[#3f5369]">{status}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="la-btn-primary w-full px-6 py-3 disabled:opacity-60"
        >
          {loading ? 'Sending...' : 'Send Your Question'}
        </button>
      </form>

      <p className="mb-8 text-[#3f5369]">
        Or write to us directly:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
          {CONTACT_EMAIL}
        </a>
      </p>
    </>
  );
}
