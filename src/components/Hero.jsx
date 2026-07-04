import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const scrollInto = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-blue-mesh animated-gradient-mesh"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-[20%] left-[10%] glow-blue opacity-70 animate-blob"></div>
      <div className="absolute bottom-[20%] right-[10%] glow-indigo opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[50%] right-[30%] glow-cyan opacity-60 animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Intro Text & Profile Photo */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col-reverse lg:flex-row items-center lg:items-start gap-8 animate-fade-in"
        >
          {/* Text Content */}
          <div className="flex-1 flex flex-col text-center lg:text-left justify-center">
            {/* Greeting */}
            <motion.div variants={itemVariants} className="inline-flex items-center self-center lg:self-start px-3.5 py-1.5 rounded-full bg-blue-100/60 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6 border border-blue-200/50 dark:border-blue-800/30 backdrop-blur-md">
              Selamat Datang
            </motion.div>

            {/* Name & Title */}
            <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl xl:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white leading-[1.2]">
              Hai, saya <span className="text-gradient-blue">Tri Mylani</span>
            </motion.h1>

            <motion.h2 variants={itemVariants} className="text-lg md:text-xl font-bold mb-6 text-slate-700 dark:text-slate-200">
              S1 Rekayasa Perangkat Lunak, Telkom University Purwokerto
            </motion.h2>

            {/* Short Tagline */}
            <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-650 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              memiliki minat dalam pengembangan perangkat lunak, 
              pengujian sistem, dan teknologi digital. 
              Selama 1 tahun 4 bulan, saya berkesempatan menjadi Student Staff di 
              Kemahasiswaan Telkom University Purwokerto, di mana saya mengembangkan 
              kemampuan dalam administrasi, komunikasi, kerja sama tim, 
              serta penyelesaian masalah. Saya senang mempelajari hal-hal baru 
              dan terus mengembangkan kemampuan untuk memberikan solusi yang bermanfaat.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => scrollInto('projects')}
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-semibold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                Lihat Proyek
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollInto('contact')}
                className="w-full sm:w-auto px-6 py-3.5 bg-white/80 dark:bg-dark-900/80 hover:bg-white dark:hover:bg-dark-800 text-slate-800 dark:text-white rounded-2xl font-semibold border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
              >
                Hubungi Saya
              </button>
              <a
                href="#"
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-100/80 hover:bg-slate-200 dark:bg-dark-800/80 dark:hover:bg-dark-700 text-slate-800 dark:text-white rounded-2xl font-semibold border border-slate-200 dark:border-slate-850 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <Download size={18} />
                Unduh CV
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-5 mt-10 text-slate-500 dark:text-slate-400">
              <a
                href="https://github.com/TriMylani"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/60 dark:bg-dark-900/60 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/50 dark:border-slate-800/40 transition-all"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/tri-mylani/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/60 dark:bg-dark-900/60 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/50 dark:border-slate-800/40 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:trimylani5@gmail.com"
                className="p-3 bg-white/60 dark:bg-dark-900/60 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200/50 dark:border-slate-800/40 transition-all"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </div>

          {/* Profile Photo */}
          <motion.div
            variants={itemVariants}
            className="flex-shrink-0 relative group mb-6 lg:mb-0"
          >
            {/* Soft Glow Behind Image */}
            <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/20 blur-2xl rounded-full scale-105 group-hover:scale-110 transition-transform duration-300 pointer-events-none -z-10 animate-pulse"></div>
            
            {/* Gradient border with float animation */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="p-1 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 shadow-xl group-hover:shadow-blue-500/10 transition-all duration-300"
            >
              {/* Profile Image container */}
              <img
                src="public/profile.jpg"
                alt="Tri Mylani Profile"
                className="w-32 h-32 md:w-44 md:h-44 object-cover rounded-full border-4 border-white dark:border-dark-900 transition-all duration-300 group-hover:scale-[1.02]"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Decorative Grid Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Glass Mockup Frame */}
          <div className="w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-3xl glass-card flex flex-col justify-between p-6 relative overflow-hidden group shadow-2xl">
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-blue-500/20 rounded-full blur-[40px]"></div>
            
            {/* Top row - Code Editor look */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-red-400"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-green-400"></span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">mylani_portfolio.js</span>
            </div>

            {/* Middle row - Snippet */}
            <div className="flex-1 font-mono text-xs md:text-sm text-slate-600 dark:text-slate-350 leading-relaxed overflow-hidden">
              <p className="text-blue-500"><span className="text-indigo-500 dark:text-indigo-400">const</span> developer = &#123;</p>
              <p className="pl-4">name: <span className="text-emerald-500">'Tri Mylani'</span>,</p>
              <p className="pl-4">alias: <span className="text-emerald-500">'Melani'</span>,</p>
              <p className="pl-4">role: <span className="text-emerald-500">'RPL Student'</span>,</p>
              <p className="pl-4">focus: [<span className="text-emerald-500">'Software Dev'</span>, <span className="text-emerald-500">'QA Testing'</span>],</p>
              <p className="pl-4 text-blue-500">skills: () =&gt; &#123;</p>
              <p className="pl-8 text-indigo-500 dark:text-indigo-400">return <span className="text-slate-700 dark:text-slate-300">['Java', 'Katalon', 'SonarQube', 'Git']</span>;</p>
              <p className="pl-4 text-blue-500">&#125;</p>
              <p className="text-blue-500">&#125;;</p>
            </div>

            {/* Bottom Row - Decorative pill */}
            <div className="mt-6 flex justify-between items-center border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
              <span className="text-[10px] tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold">Status: Terbuka untuk Kolaborasi</span>
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
            </div>
          </div>

          {/* Extra floating badges */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-4 glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2.5 border border-blue-200/50 dark:border-blue-900/30 text-xs font-semibold text-blue-600 dark:text-blue-400 shadow-md"
          >
            Mahasiswa RPL
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-4 -right-4 glass-card px-4 py-2.5 rounded-2xl flex items-center gap-2.5 border border-indigo-200/50 dark:border-indigo-900/30 text-xs font-semibold text-indigo-600 dark:text-indigo-400 shadow-md"
          >
            QA & Pengujian
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
