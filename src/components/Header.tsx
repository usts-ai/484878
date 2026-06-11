import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Départements', href: '#departements' },
  { label: 'Villages', href: '#villages' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Carte', href: '#carte' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-[#40E0D0]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <div>
              <span className={`font-bold text-lg tracking-tight ${scrolled ? 'text-[#1a3a4a]' : 'text-white'}`}>
                Villages
              </span>
              <span className={`font-light text-lg ${scrolled ? 'text-[#40E0D0]' : 'text-[#40E0D0]'}`}>
                {' '}de France
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 group ${
                  scrolled ? 'text-[#1a3a4a] hover:text-[#00BFFF]' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#40E0D0] to-[#FFA500] group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
                scrolled
                  ? 'border-[#40E0D0] text-[#1a3a4a] hover:bg-[#40E0D0]/10'
                  : 'border-white/40 text-white hover:bg-white/10'
              }`}
            >
              Connexion
            </button>
            <button
              type="button"
              className="px-5 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white shadow-lg shadow-[#FFA500]/30 hover:shadow-[#FFA500]/50 hover:scale-105 transition-all duration-300"
            >
              Explorer
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-[#1a3a4a]' : 'text-white'
            }`}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#40E0D0]/20"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-[#1a3a4a] font-medium rounded-xl hover:bg-[#40E0D0]/10 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <button
                type="button"
                className="mt-2 px-4 py-3 text-center font-semibold rounded-xl bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white"
              >
                Explorer
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
