"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  async function handleSubmit(e: any) {
    e.preventDefault();
    const body = JSON.stringify({
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value
    });
    // const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    // if (res.ok) setStatus('Message sent — thank you!');
    // else setStatus('Error sending message');
    setStatus('Message sent — thank you!'); // Mock success
  }

  return (
    <section id="contact" className="bg-dark-bg py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-teal/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-5xl md:text-6xl text-text-main mb-6">
              Let's work <br />
              <span className="text-neon-teal text-glow">together.</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
            </p>

            <div className="space-y-6 font-mono text-sm text-text-main">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center text-neon-teal border border-neon-teal/30 group-hover:shadow-neon transition-all">
                  ✉️
                </div>
                <a href="mailto:ankithaa1020@gmail.com" className="hover:text-neon-teal transition-colors">
                  ankithaa1020@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center text-neon-teal border border-neon-teal/30 group-hover:shadow-neon transition-all">
                  📞
                </div>
                <a href="tel:+916366682015" className="hover:text-neon-teal transition-colors">
                  +91 6366682015
                </a>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center text-neon-teal border border-neon-teal/30 group-hover:shadow-neon transition-all">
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
            className="glass-panel p-8 md:p-10 rounded-xl border border-neon-teal/20 shadow-lg relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-teal to-neon-cyan" />

            <div className="space-y-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-neon-teal mb-2">Name</label>
                <input
                  name="name"
                  className="w-full bg-dark-bg/50 border border-neon-teal/20 rounded p-3 focus:border-neon-teal focus:shadow-[0_0_10px_rgba(0,242,234,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-neon-teal mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  className="w-full bg-dark-bg/50 border border-neon-teal/20 rounded p-3 focus:border-neon-teal focus:shadow-[0_0_10px_rgba(0,242,234,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-neon-teal mb-2">Message</label>
                <textarea
                  name="message"
                  className="w-full bg-dark-bg/50 border border-neon-teal/20 rounded p-3 focus:border-neon-teal focus:shadow-[0_0_10px_rgba(0,242,234,0.2)] outline-none transition-all text-text-main placeholder-text-muted/20 resize-none h-32"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-neon-teal text-dark-bg font-bold uppercase tracking-widest hover:bg-neon-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,242,234,0.3)] hover:shadow-[0_0_30px_rgba(0,242,234,0.5)] rounded"
              >
                Send Message
              </button>
              {status && <p className="text-center text-sm font-mono text-neon-teal mt-4 animate-pulse">{status}</p>}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
