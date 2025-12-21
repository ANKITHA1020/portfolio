"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    const body = JSON.stringify({
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value
    });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('Message sent — thank you!');
        e.target.reset();
      } else {
        setStatus(data.error || 'Error sending message. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('Failed to connect to the server. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-dark-bg py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-5xl md:text-6xl text-text-main mb-6">
              Let's work <br />
              <span className="text-primary text-glow">together.</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
            </p>

            <div className="space-y-6 font-mono text-sm text-text-main">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/30 group-hover:shadow-lg transition-all">
                  ✉️
                </div>
                <a href="mailto:ankithaa1020@gmail.com" className="hover:text-primary transition-colors">
                  ankithaa1020@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/30 group-hover:shadow-lg transition-all">
                  📍
                </div>
                <p>Bangalore, India</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-panel p-8 md:p-10 rounded-xl border border-primary/20 shadow-lg relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />

            <div className="space-y-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-primary mb-2">Name</label>
                <input
                  name="name"
                  className="w-full bg-dark-bg/50 border border-primary/20 rounded p-3 focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-primary mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  className="w-full bg-dark-bg/50 border border-primary/20 rounded p-3 focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-primary mb-2">Message</label>
                <textarea
                  name="message"
                  className="w-full bg-dark-bg/50 border border-primary/20 rounded p-3 focus:border-primary focus:shadow-[0_0_10px_rgba(56,189,248,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20 resize-none h-32"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-dark-bg font-bold uppercase tracking-widest hover:bg-accent transition-all duration-300 shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] rounded"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {status && <p className="text-center text-sm font-mono text-primary mt-4 animate-pulse">{status}</p>}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
