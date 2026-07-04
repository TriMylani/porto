import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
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
    <footer className="relative bg-slate-50 dark:bg-dark-950 border-t border-slate-200/50 dark:border-slate-900/60 py-12 transition-colors duration-300">
      
      {/* Scroll to Top button floating inside footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={scrollToTop}
          className="p-3 bg-white dark:bg-dark-900 rounded-full border border-slate-200/60 dark:border-slate-800 shadow-md hover:shadow-xl hover:text-blue-600 dark:hover:text-blue-400 text-slate-500 hover:-translate-y-1 transition-all duration-300"
          aria-label="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Name / Brand */}
        <div className="text-center md:text-left">
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Tri Mylani
          </span>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
            Mahasiswa S1 Rekayasa Perangkat Lunak
          </p>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
          <button onClick={() => scrollInto('home')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Beranda</button>
          <button onClick={() => scrollInto('about')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Tentang</button>
          <button onClick={() => scrollInto('skills')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Keahlian</button>
          <button onClick={() => scrollInto('projects')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Proyek</button>
          <button onClick={() => scrollInto('contact')} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Kontak</button>
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3.5">
          {/* Icons */}
          <div className="flex gap-4 text-slate-400 dark:text-slate-500">
            <a href="https://github.com/TriMylani" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800 dark:hover:text-white transition-colors">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/tri-mylani/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:trimylani5@gmail.com" className="hover:text-rose-500 transition-colors">
              <Mail size={18} />
            </a>
          </div>
          {/* Copyright text */}
          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-600">
            &copy; {currentYear} Tri Mylani. Seluruh hak cipta dilindungi.
          </span>
        </div>

      </div>
    </footer>
  );
}
