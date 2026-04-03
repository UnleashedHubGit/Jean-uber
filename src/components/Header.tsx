import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Domov', href: '#' },
    { name: 'O meni', href: '#o-meni' },
    { name: 'Storitve', href: '#storitve' },
    { name: 'Rezultati', href: '#rezultati' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-0 group">
          <span className="text-2xl font-black tracking-tighter text-white uppercase leading-none group-hover:text-accent transition-colors duration-300">Jean</span>
          <span className="text-2xl font-light tracking-tighter text-accent uppercase leading-none ml-1 group-hover:text-white transition-colors duration-300">Šuber</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#kontakt" 
            className="bg-accent text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
          >
            Pridruži se
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-dark border-t border-white/5 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-white/70"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#kontakt" 
                className="bg-accent text-white px-6 py-4 rounded-xl text-center font-bold shadow-lg shadow-accent/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Rezerviraj brezplačen posvet
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
