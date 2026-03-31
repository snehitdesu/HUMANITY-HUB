import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12 px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-glow">
                <Globe className="text-white w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold tracking-tighter leading-none">
                  HUMANITY<span className="text-primary italic font-serif font-normal lowercase tracking-normal">hub</span>
                </span>
                <span className="text-[9px] font-bold text-primary uppercase tracking-[0.4em] mt-1">Empowering Change</span>
              </div>
            </div>
            <p className="text-white/40 leading-relaxed font-light text-lg">
              Empowering communities through sustainable initiatives and compassionate action. Join us in creating a brighter future for all.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group"
                >
                  <Icon className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-10">Navigation</h4>
            <ul className="space-y-5 text-white/50 font-light">
              <li><Link to="/about" className="hover:text-primary hover:translate-x-2 transition-all inline-block">About Our Mission</Link></li>
              <li><Link to="/works" className="hover:text-primary hover:translate-x-2 transition-all inline-block">Our Impact Works</Link></li>
              <li><Link to="/gallery" className="hover:text-primary hover:translate-x-2 transition-all inline-block">Photo Gallery</Link></li>
              <li><Link to="/volunteer" className="hover:text-primary hover:translate-x-2 transition-all inline-block">Become a Volunteer</Link></li>
              <li><Link to="/contact" className="hover:text-primary hover:translate-x-2 transition-all inline-block">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-10">Get in Touch</h4>
            <ul className="space-y-6 text-white/50 font-light">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="leading-relaxed">123 Global Impact Way,<br />San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span>+1 (555) 000-1234</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>hello@humanityhub.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-10">Newsletter</h4>
            <p className="text-white/40 mb-8 font-light">Stay updated with our latest impact stories and community news.</p>
            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                />
              </div>
              <button className="w-full bg-primary hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl transition-all shadow-glow uppercase tracking-[0.2em] text-xs">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/30 text-xs font-bold uppercase tracking-[0.2em]">
          <p>© 2026 Humanity Hub. Crafted with compassion.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
