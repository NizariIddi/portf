import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Easter egg: 5 rapid clicks on the logo opens admin
  const handleLogoClick = useCallback(() => {
    clickCount.current += 1;

    if (clickTimer.current) clearTimeout(clickTimer.current);

    if (clickCount.current >= 5) {
      clickCount.current = 0;
      window.location.hash = '#/admin';
    } else {
      clickTimer.current = setTimeout(() => {
        clickCount.current = 0;
      }, 1500);
    }
  }, []);

  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo — 5x click opens admin */}
          <div
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={handleLogoClick}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white">
              Dev<span className="text-primary-400">.</span>folio
            </span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-slate-500">
            <span>© 2025 — Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span>and lots of ☕</span>
          </div>

          {/* Back to Top */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
