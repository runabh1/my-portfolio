import React, { useState } from 'react';
import { AppId } from '../../../xpTypes';
import { ExplorerChrome } from '../ExplorerChrome';

interface ContactAppProps {
  onNavigate: (id: AppId) => void;
}

export const ContactApp: React.FC<ContactAppProps> = ({ onNavigate }) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://formsubmit.co/ajax/arunabh.bhatta122@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name || 'Visitor'}`,
        }),
      });

      if (!res.ok) throw new Error('Failed to send');
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <ExplorerChrome address="mailto:arunabh.bhatta122@gmail.com" onNavigate={onNavigate}>
      <div className="max-w-xl space-y-4">
        <div className="border-b border-gray-200 pb-2">
          <h1 className="text-lg font-bold text-[#003399]">Contact Me</h1>
          <p className="text-xs text-gray-600">
            I&apos;m currently looking for new opportunities. Send a message directly from here!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <a
            href="mailto:arunabh.bhatta122@gmail.com"
            className="p-2.5 bg-[#f0f5ff] border border-[#b5c9f0] rounded hover:border-[#0054e3] flex items-center gap-2"
          >
            <span>✉️</span>
            <span className="truncate font-medium text-[#003399]">
              arunabh.bhatta122@gmail.com
            </span>
          </a>
          <a
            href="tel:+917002168639"
            className="p-2.5 bg-[#f0f5ff] border border-[#b5c9f0] rounded hover:border-[#0054e3] flex items-center gap-2"
          >
            <span>📞</span>
            <span className="font-medium text-[#003399]">+91 7002168639</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="w-full px-2.5 py-1.5 border border-[#7f9db9] rounded-sm focus:outline-none focus:border-[#0054e3]"
            />
          </div>
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="w-full px-2.5 py-1.5 border border-[#7f9db9] rounded-sm focus:outline-none focus:border-[#0054e3]"
            />
          </div>
          <div>
            <label className="block font-semibold text-gray-700 mb-1">
              Message
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Arunabh, let's connect..."
              className="w-full px-2.5 py-1.5 border border-[#7f9db9] rounded-sm focus:outline-none focus:border-[#0054e3]"
            />
          </div>
          <div className="flex items-center justify-between pt-1">
            {status === 'sent' && (
              <span className="text-green-700 font-semibold">
                ✓ Message sent directly to Arunabh!
              </span>
            )}
            {status === 'error' && (
              <span className="text-red-600 font-semibold">
                Failed to send. Please try again or email directly.
              </span>
            )}
            {(status === 'idle' || status === 'sending') && <span />}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="px-4 py-1.5 bg-[#0054e3] text-white font-semibold rounded hover:bg-[#1941a5] disabled:opacity-60 cursor-pointer"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </ExplorerChrome>
  );
};
