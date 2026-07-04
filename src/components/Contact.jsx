import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white dark:bg-dark-900 transition-colors duration-300">
      {/* Background glow elements */}
      <div className="absolute top-[20%] left-[5%] glow-blue opacity-35"></div>
      <div className="absolute bottom-[20%] right-[5%] glow-indigo opacity-35"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
          >
            Hubungi <span className="text-gradient-blue">Saya</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Details Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Mari Diskusikan Proyek Anda
              </h3>
              <p className="text-slate-600 dark:text-slate-355 mb-8 leading-relaxed">
                Saya selalu terbuka untuk mendiskusikan pengembangan perangkat lunak, pengujian sistem, otomatisasi QA, atau kolaborasi proyek digital. Silakan hubungi saya!
              </p>

              {/* Detail Items list */}
              <div className="space-y-6">
                
                {/* Email item */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 rounded-2xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Email Saya</span>
                    <a href="mailto:trimylani5@gmail.com" className="text-base font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
                      trimylani5@gmail.com
                    </a>
                  </div>
                </div>

                {/* GitHub link */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 bg-slate-50 dark:bg-dark-850 rounded-2xl text-slate-700 dark:text-slate-300 group-hover:scale-110 transition-transform">
                    <Github size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Eksplorasi Kode</span>
                    <a href="https://github.com/TriMylani" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
                      github.com/TriMylani
                    </a>
                  </div>
                </div>

                {/* LinkedIn link */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 bg-sky-50 dark:bg-sky-950/20 rounded-2xl text-sky-600 dark:text-sky-400 group-hover:scale-110 transition-transform">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Hubungkan</span>
                    <a href="https://www.linkedin.com/in/tri-mylani/" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">
                      linkedin.com/in/tri-mylani/
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 bg-teal-50 dark:bg-teal-950/20 rounded-2xl text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Lokasi</span>
                    <span className="text-base font-medium text-slate-700 dark:text-slate-300">
                      Mahasiswa Rekayasa Perangkat Lunak, Indonesia
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Form Card Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-800/40 relative">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="px-4 py-3.5 rounded-2xl bg-slate-50/50 dark:bg-dark-850/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                        placeholder="Nama Anda"
                      />
                    </div>

                    {/* Email input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="px-4 py-3.5 rounded-2xl bg-slate-50/50 dark:bg-dark-850/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                        placeholder="email-anda@example.com"
                      />
                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Pesan Anda
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        className="px-4 py-3.5 rounded-2xl bg-slate-50/50 dark:bg-dark-850/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium resize-none"
                        placeholder="Halo Mel, mari berkolaborasi dalam..."
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2.5 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Mengirim Pesan...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <CheckCircle className="text-emerald-500 mb-4" size={60} />
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Pesan Terkirim!</h4>
                    <p className="text-slate-600 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
                      Terima kasih telah menghubungi saya! Pesan Anda telah berhasil dikirim. Saya akan segera membalas pesan Anda.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-dark-800 dark:hover:bg-dark-700 text-slate-800 dark:text-white text-sm font-semibold rounded-xl border border-slate-200 dark:border-slate-800 transition-all"
                    >
                      Kirim Pesan Lain
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
