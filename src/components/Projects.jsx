import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code2, ShieldCheck, Heart } from 'lucide-react';

export default function Projects() {
  const projectsData = [
    {
      title: 'Sistem Manajemen Org Mahasiswa Terintegrasi',
      category: 'Aplikasi Web',
      icon: <Code2 className="text-blue-500" size={24} />,
      description: 'Sebuah platform kampus komprehensif yang dirancang untuk menyederhanakan alur kerja administratif, manajemen anggaran, proposal kegiatan, dan komunikasi anggota untuk organisasi mahasiswa.',
      tech: ['React', 'PHP', 'MySQL', 'Tailwind CSS', 'REST API'],
      github: 'https://github.com/yourusername',
      demo: '#',
    },
    {
      title: 'Family Hub',
      category: 'Aplikasi Frontend',
      icon: <Heart className="text-rose-500" size={24} />,
      description: 'Dasbor web kolaboratif yang menghubungkan anggota keluarga. Fitur mencakup papan tugas interaktif bersama, jadwal kalender, umpan privat, dan pengumuman real-time.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'JSON State'],
      github: 'https://github.com/yourusername',
      demo: '#',
    },
    {
      title: 'Suite Otomatisasi QA Perangkat Lunak',
      category: 'Jaminan Kualitas & Pengujian',
      icon: <ShieldCheck className="text-emerald-500" size={24} />,
      description: 'Skrip dan suite pengujian otomatis komprehensif untuk validasi regresi, fungsional, dan kinerja portal web, terintegrasi dengan gate kualitas SonarQube.',
      tech: ['Katalon Studio', 'Groovy', 'SonarQube', 'Automation', 'CI/CD'],
      github: 'https://github.com/yourusername',
      demo: '#',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-dark-950 transition-colors duration-300">
      {/* Decorative gradient blur */}
      <div className="absolute top-[20%] right-[10%] glow-cyan opacity-40"></div>
      <div className="absolute bottom-[20%] left-[5%] glow-blue opacity-30"></div>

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
            Proyek <span className="text-gradient-blue">Saya</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="glass-card flex flex-col justify-between rounded-3xl p-6 shadow-md hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 border border-slate-200/50 dark:border-slate-800/40"
            >
              <div>
                {/* Card Icon & Category */}
                <div className="flex justify-between items-center mb-6">
                  <div className="p-3 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-850">
                    {project.icon}
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-100/50 dark:border-blue-900/30">
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-355 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Stack List */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-medium font-mono px-2.5 py-1 rounded-md bg-slate-100/60 dark:bg-dark-850 text-slate-600 dark:text-slate-400 border border-slate-200/30 dark:border-slate-800/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/40 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                  >
                    <Github size={16} />
                    <span>Repositori</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <span>Demo</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
