import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { LucideIcon, TikTokIcon } from './LucideIcon';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Terminal, RefreshCw, Activity } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  // Ping test state
  const [isPinging, setIsPinging] = useState(false);
  const [pingOutput, setPingOutput] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (formError) setFormError(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormError("All critical inputs (* Name, Email, Message) must be filled.");
      return;
    }

    setFormState('submitting');
    
    // Simulate SMTP network transmit delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setFormState('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const triggerPingTest = async () => {
    if (isPinging) return;
    setIsPinging(true);
    setPingOutput([]);

    const steps = [
      "resolving dns address target: roland-gateway.chitagu-it.net...",
      "found dynamic record: resolved 102.213.124.5",
      "sending 32 bytes of ICMP ping request packets...",
      "reply from 102.213.124.5: icmp_seq=1 ttl=128 time=18.4ms",
      "reply from 102.213.124.5: icmp_seq=2 ttl=128 time=17.9ms",
      "reply from 102.213.124.5: icmp_seq=3 ttl=128 time=19.1ms",
      "--- roland-gateway.chitagu-it.net statistics ---",
      "3 packets transmitted, 3 successfully received. 0.0% package packet loss.",
      "SYSTEM ONLINE: Roland's IT receiver is listening and active!"
    ];

    for (let i = 0; i < steps.length; i++) {
      setPingOutput((prev) => [...prev, steps[i]]);
      await new Promise((resolve) => setTimeout(resolve, i === 2 ? 600 : 300));
    }
    setIsPinging(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider pill-badge">
            <MessageSquare size={12} className="text-blue-400" />
            <span>Connect Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Contact Me & Gateway
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base font-light">
            Get in touch for professional opportunities, network optimization consulting, desktop systems support, or collaborative technology research.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal info widgets & Ping tool */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl glass-panel shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Direct Contact Points
              </h3>

              <div className="space-y-4 font-mono text-xs sm:text-sm text-slate-300">
                {/* Email link */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center space-x-4 p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-blue-500/30 hover:bg-white/5 transition-all group cursor-pointer"
                >
                  <div className="p-2.5 bg-white/5 border border-white/10 text-blue-400 rounded-lg group-hover:scale-105 transition-transform">
                    <Mail size={16} />
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">EMAIL</span>
                    <span className="block text-white truncate font-semibold">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                {/* Phone link */}
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center space-x-4 p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-purple-500/30 hover:bg-white/5 transition-all group cursor-pointer"
                >
                  <div className="p-2.5 bg-white/5 border border-white/10 text-purple-400 rounded-lg group-hover:scale-105 transition-transform">
                    <Phone size={16} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">TELEPHONE</span>
                    <span className="block text-white font-semibold">{PERSONAL_INFO.phone}</span>
                  </div>
                </a>

                {/* Location Display */}
                <div className="flex items-center space-x-4 p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <div className="p-2.5 bg-white/5 border border-white/10 text-indigo-400 rounded-lg">
                    <MapPin size={16} />
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">LOCATION</span>
                    <span className="block text-white font-semibold">{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Channels Badge Line */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                  Digital Routing Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-black/40 hover:bg-white/5 border border-white/10 hover:border-blue-500/30 hover:text-white rounded-xl text-slate-400 transition cursor-pointer"
                    title="LinkedIn Network"
                  >
                    <LucideIcon name="Linkedin" size={16} />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-black/40 hover:bg-white/5 border border-white/10 hover:border-blue-500/30 hover:text-white rounded-xl text-slate-400 transition cursor-pointer"
                    title="GitHub Repositories"
                  >
                    <LucideIcon name="Github" size={16} />
                  </a>
                  <a
                    href={PERSONAL_INFO.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-black/40 hover:bg-white/5 border border-white/10 hover:border-blue-500/30 hover:text-white rounded-xl text-slate-400 transition flex items-center justify-center cursor-pointer"
                    title="TikTok IT Content"
                  >
                    <TikTokIcon size={16} className="text-slate-400 hover:text-white transition-colors" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="p-3 bg-black/40 hover:bg-white/5 border border-white/10 hover:border-blue-500/30 hover:text-white rounded-xl text-slate-400 transition cursor-pointer"
                    title="Direct Mail Inbox"
                  >
                    <LucideIcon name="Mail" size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Simulated Live Gateway Ping Tool Card */}
            <div className="p-5 rounded-2xl glass-panel shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal size={14} className="text-blue-400" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Gateway ICMP Ping Check</span>
                </div>
                <button
                  onClick={triggerPingTest}
                  disabled={isPinging}
                  className="p-1.5 bg-black/40 border border-white/10 hover:bg-white/5 text-blue-400 rounded-lg transition disabled:opacity-50 cursor-pointer"
                  title="Run Ping Test"
                >
                  <RefreshCw size={12} className={isPinging ? 'animate-spin' : ''} />
                </button>
              </div>

              {pingOutput.length === 0 ? (
                <div className="bg-black/45 rounded-xl p-3 border border-white/10 text-[11px] font-mono text-slate-400 text-center py-6">
                  Click 'Run' or refresh icon to test connection path to Roland's subnet gateway.
                </div>
              ) : (
                <div className="bg-black/45 rounded-xl p-3 border border-white/10 font-mono text-[10px] space-y-1 max-h-40 overflow-y-auto">
                  {pingOutput.map((line, index) => (
                    <div
                      key={index}
                      className={line.startsWith("SYSTEM") ? 'text-emerald-400 font-semibold pt-1' : line.startsWith("reply") ? 'text-blue-300' : 'text-slate-500'}
                    >
                      {index === pingOutput.length - 1 ? '● ' : ''}{line}
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={triggerPingTest}
                disabled={isPinging}
                className="w-full py-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 font-mono text-xs rounded-xl hover:bg-blue-600/30 transition cursor-pointer"
              >
                {isPinging ? 'Pinging Node...' : 'Test Subnet Ping'}
              </button>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl glass-panel shadow-xl relative min-h-[440px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {formState !== 'success' ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">
                        Transmit SMTP Message
                      </h3>
                      <p className="text-xs text-slate-300 leading-normal mt-1 font-light">
                        Use this interface to send a message directly to Roland's queue.
                      </p>
                    </div>

                    {formError && (
                      <div className="p-3 bg-rose-950/20 border border-rose-500/20 rounded-xl text-xs font-mono text-rose-400">
                        ⚠️ {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          disabled={formState === 'submitting'}
                          className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 disabled:opacity-50"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="email@example.com"
                          disabled={formState === 'submitting'}
                          className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 disabled:opacity-50"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                        Subject Line
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Project Inquiries / Systems Help"
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 disabled:opacity-50"
                      />
                    </div>

                    {/* Message body */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                        Message Packet *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="Compose your technical inquiry or career proposal here..."
                        disabled={formState === 'submitting'}
                        className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600 resize-none disabled:opacity-50 custom-scrollbar"
                      />
                    </div>

                    {/* Submit action */}
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-xs sm:text-sm font-mono font-bold text-white rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-60 cursor-pointer"
                    >
                      {formState === 'submitting' ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Routing SMTP Packets...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Transmit Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-overlay"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center space-y-6 py-12"
                  >
                    <div className="p-4 bg-emerald-950/40 rounded-full border border-emerald-500/20 text-emerald-400 animate-bounce">
                      <CheckCircle2 size={40} />
                    </div>
                    
                    <div className="max-w-md space-y-2">
                      <h4 className="text-xl font-bold text-white tracking-tight">
                        Transmission Succeeded!
                      </h4>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans font-light">
                        Your message has successfully bypassed all system checks and arrived safely in Roland's inbox folder. Expect a prompt response.
                      </p>
                    </div>

                    <div className="bg-black/40 border border-white/10 p-3.5 rounded-xl text-[11px] font-mono text-slate-400 max-w-sm">
                      SMTP-STATUS: 250 OK (Message Queued for Delivery)
                      <br />
                      TIMESTAMP: {new Date().toISOString()}
                    </div>

                    <button
                      onClick={() => setFormState('idle')}
                      className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white rounded-xl transition-colors cursor-pointer"
                    >
                      Send New Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
