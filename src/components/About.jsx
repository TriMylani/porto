import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Compass, Award } from 'lucide-react';

export default function About() {
  const cardData = [
    {
      icon: <Code className="text-blue-600 dark:text-blue-400" size={24} />,
      title: 'Pengembangan Web & Rekayasa',
      desc: 'Membangun situs web yang cepat, bersih, dan interaktif menggunakan React, Tailwind CSS, dan teknologi backend standar.'
    },
    {
      icon: <Compass className="text-cyan-600 dark:text-cyan-400" size={24} />,
      title: 'UI/UX & Desain',
      desc: 'Menciptakan antarmuka pengguna yang modern, ramah pengguna, dan responsif dengan fokus pada pembuatan prototipe di Figma.'
    },
    {
      icon: <BookOpen className="text-indigo-600 dark:text-indigo-400" size={24} />,
      title: 'Pembelajaran Berkelanjutan',
      desc: 'Sedang menempuh program studi Rekayasa Perangkat Lunak, mengeksplorasi arsitektur baru, pola desain, dan alat otomatisasi.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-dark-950 transition-colors duration-300">
      {/* Decorative Blur */}
      <div className="absolute top-[30%] right-[5%] glow-cyan opacity-40"></div>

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
            Tentang <span className="text-gradient-blue">Saya</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white">
              Mahasiswa Rekayasa Perangkat Lunak yang Berdedikasi dalam Menciptakan Solusi Digital
            </h3>
            
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-355 leading-relaxed">
              Saya merupakan mahasiswa S1 Rekayasa Perangkat Lunak di Telkom University Purwokerto yang memiliki ketertarikan besar pada pengembangan perangkat lunak, pengembangan web, pengujian sistem, serta teknologi digital. Saya senang mempelajari teknologi baru dan membangun aplikasi yang bermanfaat serta memberikan pengalaman pengguna yang baik.
            </p>
            
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-355 leading-relaxed">
              Selama menempuh pendidikan, saya aktif mengembangkan kemampuan teknis melalui berbagai proyek akademik maupun pribadi. Selain itu, pengalaman selama 1 tahun 4 bulan sebagai Student Staff Kemahasiswaan Telkom University Purwokerto telah membentuk kemampuan saya dalam bekerja secara kolaboratif, mengelola administrasi, berkomunikasi secara profesional, serta menyelesaikan berbagai tantangan dengan penuh tanggung jawab.
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/50 dark:border-slate-800/40">
                <span className="block text-3xl font-extrabold text-blue-600 dark:text-blue-400">10+</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Teknologi Digunakan</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-dark-900/40 border border-slate-200/50 dark:border-slate-800/40">
                <span className="block text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">3+</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Proyek Utama</span>
              </div>
            </div>
          </motion.div>

          {/* Right Core Competences */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            {cardData.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl glass-card flex gap-5 items-start hover:border-blue-400/50 dark:hover:border-blue-500/30 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex-shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{card.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-355 leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
