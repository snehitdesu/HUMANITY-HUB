import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X, Globe, Search, ChevronDown, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import DonateModal from './DonateModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Prevent scroll when mobile menu or search is open
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen, isSearchOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Works', path: '/works' },
    { 
      name: 'Get Involved', 
      path: '#',
      dropdown: [
        { name: 'Volunteer', path: '/volunteer', description: 'Join our global community of changemakers.' },
        { name: 'Gallery', path: '/gallery', description: 'See the impact of our work through visuals.' },
        { name: 'Contact', path: '/contact', description: 'Reach out to our support team.' },
      ]
    },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#' },
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 py-6',
          isScrolled ? 'bg-white/90 backdrop-blur-2xl shadow-premium py-4' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group relative z-[60]">
            <div className="relative">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-glow group-hover:rotate-[360deg] transition-transform duration-1000 ease-in-out">
                <Globe className="text-white w-6 h-6" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-2xl font-display font-bold tracking-tighter leading-none flex items-center gap-1",
                isScrolled || isMobileMenuOpen ? "text-slate-900" : "text-white"
              )}>
                HUMANITY<span className="text-primary italic font-serif font-normal lowercase tracking-normal">hub</span>
              </span>
              <span className={cn(
                "text-[9px] font-bold tracking-[0.4em] uppercase opacity-60",
                isScrolled || isMobileMenuOpen ? "text-slate-500" : "text-white"
              )}>
                Empowering Change
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:text-primary flex items-center gap-1.5 py-2",
                    location.pathname === link.path ? "text-primary" : (isScrolled ? "text-slate-600" : "text-white/80")
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", activeDropdown === link.name && "rotate-180")} />}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full",
                    location.pathname === link.path && "w-full"
                  )} />
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white rounded-2xl shadow-premium p-4 mt-2 border border-slate-100"
                    >
                      <div className="space-y-2">
                        {link.dropdown.map((subItem) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className="block p-3 rounded-xl hover:bg-slate-50 transition-colors group/item"
                          >
                            <div className="text-xs font-bold text-slate-900 mb-1 group-hover/item:text-primary transition-colors">{subItem.name}</div>
                            <div className="text-[10px] text-slate-500 leading-tight">{subItem.description}</div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            
            <div className="h-6 w-[1px] bg-slate-200 mx-2 opacity-20" />

            <button
              onClick={() => setIsSearchOpen(true)}
              className={cn(
                "p-2 transition-all hover:scale-110",
                isScrolled ? "text-slate-600" : "text-white"
              )}
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsDonateModalOpen(true)}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shadow-glow hover:-translate-y-1 active:scale-95"
            >
              Support Us
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 relative z-[60]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="text-slate-900 w-7 h-7" />
            ) : (
              <Menu className={cn("w-7 h-7", isScrolled ? "text-slate-900" : "text-white")} />
            )}
          </button>
        </div>

        {/* Full-screen Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-white z-50 md:hidden flex flex-col"
            >
              <div className="flex-1 flex flex-col justify-center px-10 pt-20">
                <div className="space-y-8">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                    >
                      {link.dropdown ? (
                        <div className="space-y-4">
                          <div className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">{link.name}</div>
                          {link.dropdown.map((sub) => (
                            <Link
                              key={sub.name}
                              to={sub.path}
                              className="block text-4xl font-display font-bold text-slate-900 hover:text-primary transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <Link
                          to={link.path}
                          className={cn(
                            "text-5xl font-display font-bold transition-colors",
                            location.pathname === link.path ? "text-primary" : "text-slate-900 hover:text-primary"
                          )}
                        >
                          {link.name}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-16 pt-12 border-t border-slate-100"
                >
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-6">Connect With Us</div>
                  <div className="flex gap-6">
                    {socialLinks.map((social, i) => (
                      <a 
                        key={i} 
                        href={social.href} 
                        className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all"
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="p-10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsDonateModalOpen(true);
                  }}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm shadow-glow flex items-center justify-center gap-3"
                >
                  Support Our Mission <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[70] flex items-center justify-center p-6"
            >
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors p-4"
              >
                <X className="w-10 h-10" />
              </button>

              <div className="max-w-4xl w-full">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="text-primary text-xs font-bold uppercase tracking-[0.5em] mb-8 text-center">Search Humanity Hub</div>
                  <div className="relative">
                    <input
                      autoFocus
                      type="text"
                      placeholder="Type to search projects, news, or impact..."
                      className="w-full bg-transparent border-b-2 border-white/10 py-8 text-4xl md:text-6xl font-display font-bold text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-all"
                    />
                    <Search className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 text-white/20" />
                  </div>
                  <div className="mt-12 flex flex-wrap gap-4 justify-center">
                    {['Clean Water', 'Education', 'Health Care', 'Emergency Relief', 'Sustainability'].map((tag) => (
                      <button key={tag} className="px-6 py-2 rounded-full border border-white/10 text-white/40 text-xs font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <DonateModal isOpen={isDonateModalOpen} onClose={() => setIsDonateModalOpen(false)} />
    </>
  );
};

export default Navbar;
