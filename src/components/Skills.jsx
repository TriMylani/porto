import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Database, Settings } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend & UI/UX',
      icon: <Layout className="text-blue-500" size={22} />,
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'React', level: 75 },
        { name: 'Figma', level: 80 },
      ],
    },
    {
      title: 'Administrasi',
      icon: <Database className="text-cyan-500" size={22} />,
      skills: [
        { name: 'Excel', level: 75 },
        { name: 'Word', level: 80 },
        { name: 'Microsoft PowerPoint', level: 80 },
        { name: 'Google Workspace (Docs, Sheets, Form, Drive)', level: 75 },
        { name: 'Email Management', level: 80 },
      ],
    },
    {
      title: 'Tools, Kualitas & Pengujian',
      icon: <Settings className="text-indigo-500" size={22} />,
      skills: [
        { name: 'Git', level: 85 },
        { name: 'GitHub', level: 85 },
        { name: 'Katalon Studio', level: 80 },
        { name: 'SonarQube', level: 75 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-dark-900 transition-colors duration-300">
      {/* Background glowing gradients */}
      <div className="glow-blue left-[10%] bottom-[10%] opacity-30"></div>
      <div className="glow-indigo right-[10%] top-[10%] opacity-35"></div>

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
            Keahlian <span className="text-gradient-blue">Saya</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '60px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-card p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/40 relative group overflow-hidden"
            >
              {/* Top ambient color strip */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-8">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 rounded-xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{skill.name}</span>
                      <span className="font-mono text-xs text-blue-600 dark:text-blue-400 font-bold">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-slate-100 dark:bg-dark-850 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 * skillIdx }}
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Extra display showing all skills as interactive hover pills */}
        <div className="mt-16 text-center">
          <p className="text-sm font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase mb-6">
            Ringkasan Cepat
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {skillCategories.flatMap(c => c.skills).map((skill, sIdx) => (
              <motion.span
                key={sIdx}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-4 py-2 text-sm font-medium rounded-full bg-slate-50 dark:bg-dark-900 border border-slate-200/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400/50 dark:hover:border-blue-500/30 transition-all shadow-sm cursor-default"
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
