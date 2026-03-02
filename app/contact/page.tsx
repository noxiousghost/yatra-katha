'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/contact-form`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to send message');
      }
    } catch (error) {
      setStatus('error');
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <div className="bg-[#161616] min-h-screen">
      {/* ── Header ──────────────────────────────────────── */}
      <header className="max-w-[1320px] mx-auto px-6 pt-40 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8">
          <div className="lg:w-2/12">
            <span className="sec-label pt-2 block">Contact</span>
          </div>
          <div className="lg:w-10/12">
            <ScrollReveal>
              <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[0.95] text-white">
                Have an idea?
                <br />
                <span className="text-white/30">
                  Let&apos;s bring it to life.
                </span>
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </header>

      <div className="border-t border-white/10" />

      {/* ── Content ─────────────────────────────────────── */}
      <div className="max-w-[1320px] mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-8/12">
            <ScrollReveal delay={0.1}>
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label htmlFor="name" className="sec-label text-white/40 block">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-transparent border-b border-white/10 py-4 text-white font-body text-lg outline-none focus:border-[#DDF160] transition-colors placeholder:text-white/10"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="email" className="sec-label text-white/40 block">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="hello@example.com"
                      className="w-full bg-transparent border-b border-white/10 py-4 text-white font-body text-lg outline-none focus:border-[#DDF160] transition-colors placeholder:text-white/10"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label htmlFor="subject" className="sec-label text-white/40 block">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Project Inquiry"
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-body text-lg outline-none focus:border-[#DDF160] transition-colors placeholder:text-white/10"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="message" className="sec-label text-white/40 block">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-body text-lg outline-none focus:border-[#DDF160] transition-colors placeholder:text-white/10 resize-none"
                  />
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-arrow btn-arrow-accent text-base"
                  >
                    <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                    <span className="arrow-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </div>

                {status === 'success' && (
                  <p className="text-[#DDF160] font-body text-sm animate-reveal">{message}</p>
                )}
                {status === 'error' && (
                  <p className="text-red-400 font-body text-sm animate-reveal">{message}</p>
                )}
              </form>
            </ScrollReveal>
          </div>

          <aside className="lg:w-4/12">
            <ScrollReveal delay={0.2}>
              <div className="sticky top-28 space-y-12">
                <div>
                  <h6 className="sec-label mb-6">Contact Info</h6>
                  <div className="space-y-6">
                    <div className="group">
                      <span className="block text-white/30 text-xs font-body uppercase tracking-widest mb-2">Email</span>
                      <a href="mailto:hello@example.com" className="font-display text-xl font-bold text-white group-hover:text-[#DDF160] transition-colors">
                        hello@example.com
                      </a>
                    </div>
                    <div className="group">
                      <span className="block text-white/30 text-xs font-body uppercase tracking-widest mb-2">Location</span>
                      <span className="font-display text-xl font-bold text-white">
                        Global / Remote
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h6 className="sec-label mb-6">Socials</h6>
                  <div className="flex flex-col gap-4">
                    {['LinkedIn', 'Twitter', 'GitHub', 'Instagram'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="flex items-center justify-between group py-2 border-b border-white/5"
                      >
                        <span className="text-white/60 group-hover:text-white transition-colors font-body">{social}</span>
                        <span className="text-[#DDF160] opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
