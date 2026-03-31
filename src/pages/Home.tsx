import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Users, Globe, Heart, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, TESTIMONIALS } from '../constants';
import { cn } from '../lib/utils';

const Counter = ({ value, label }: { value: number; label: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
        {count.toLocaleString()}+
      </div>
      <div className="text-slate-500 font-medium uppercase tracking-wider text-xs">{label}</div>
    </div>
  );
};

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ y: y1, scale }}
          className="absolute inset-0 z-0 parallax-bg"
        >
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="absolute inset-0 cinematic-overlay z-1" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ opacity }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-primary font-bold text-xs mb-8 tracking-[0.2em] uppercase"
            >
              Building a Legacy of Hope
            </motion.span>
            <h1 className="text-6xl md:text-[7rem] font-display font-bold text-white mb-10 leading-[0.9] tracking-tighter text-glow">
              Humanity <br />
              <span className="text-primary italic font-serif font-normal lowercase tracking-normal">meets</span> Hub.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Transforming global challenges into local triumphs through sustainable innovation and radical compassion.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/volunteer"
                className="group relative w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full font-bold text-lg transition-all overflow-hidden"
              >
                <span className="relative z-10">Join the Movement</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
              <Link
                to="/works"
                className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg transition-all hover:border-white/40"
              >
                Our Impact
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
        >
          <span className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Explore</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Stats Section - Refined */}
      <section className="py-32 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16">
            <Counter value={50000} label="Trees Planted" />
            <Counter value={12000} label="Lives Impacted" />
            <Counter value={850} label="Active Volunteers" />
            <Counter value={15} label="Countries Reached" />
          </div>
        </div>
      </section>

      {/* Mission Section - Editorial Layout */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-premium group">
                <img
                  src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800"
                  alt="Mission"
                  className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
              </div>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary rounded-3xl -z-10 rotate-12 opacity-20 blur-2xl" />
              <div className="absolute top-1/2 -right-12 -translate-y-1/2 w-24 h-24 bg-white rounded-2xl shadow-premium flex items-center justify-center z-20">
                <Heart className="w-10 h-10 text-primary fill-current" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-10"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-[1px] w-12 bg-primary" />
                  <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Our Philosophy</span>
                </div>
                <h3 className="text-5xl md:text-6xl font-display font-bold leading-[0.95] tracking-tighter">
                  Small actions, <br />
                  <span className="text-primary italic font-serif font-normal">infinite</span> ripples.
                </h3>
                <p className="text-slate-500 text-xl leading-relaxed font-light">
                  Humanity Hub was born from the idea that sustainable change doesn't happen in isolation. It happens when we bridge the gap between resources and resolve.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { icon: Globe, title: 'Global Reach', desc: 'Operating in 15+ countries across 3 continents.' },
                  { icon: Heart, title: 'Pure Intent', desc: '100% of public donations go directly to projects.' },
                  { icon: Users, title: 'Community Led', desc: 'Projects designed with local leaders.' },
                  { icon: CheckCircle2, title: 'Proven Impact', desc: 'Transparent reporting and measurable results.' },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-bold text-slate-900 tracking-tight">{item.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              <Link
                to="/about"
                className="group inline-flex items-center gap-3 text-slate-900 font-bold text-lg"
              >
                <span className="border-b-2 border-primary pb-1">Discover Our Story</span>
                <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects - Bento Style */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Active Projects</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-display font-bold tracking-tighter leading-none">Making a Difference, <br />One Life at a Time.</h3>
            </div>
            <Link
              to="/works"
              className="bg-slate-900 text-white px-10 py-5 rounded-full font-bold transition-all hover:bg-slate-800 hover:shadow-2xl"
            >
              View All Initiatives
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {PROJECTS.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className={cn(
                  "group relative rounded-[2.5rem] overflow-hidden cursor-pointer",
                  i === 0 ? "md:col-span-8 h-[600px]" : "md:col-span-4 h-[600px]"
                )}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                
                <div className="absolute bottom-10 left-10 right-10 space-y-4">
                  <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-primary text-[10px] font-bold uppercase tracking-widest">
                    {project.category}
                  </span>
                  <h4 className="text-3xl md:text-4xl text-white font-display font-bold tracking-tight">{project.title}</h4>
                  <p className="text-white/60 text-lg line-clamp-2 font-light max-w-xl">{project.description}</p>
                  <div className="pt-4 flex items-center gap-3 text-white font-bold group-hover:gap-5 transition-all">
                    <span>Explore Project</span>
                    <ArrowRight className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.3em]">Voices of Impact</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter">What our community says.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] space-y-8"
              >
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Heart key={s} className="w-4 h-4 text-primary fill-current" />
                  ))}
                </div>
                <p className="text-xl text-white/80 font-light italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/30" />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-xs text-primary font-bold uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Cinematic */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[4rem] overflow-hidden bg-slate-900 py-32 px-10 text-center text-white shadow-premium">
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1920"
              alt="CTA Pattern"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-slate-900" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.85]">
              The future <br />
              <span className="text-primary italic font-serif font-normal">needs</span> you.
            </h2>
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light max-w-2xl mx-auto">
              Whether it's an hour of your time or a lifetime of commitment, every contribution fuels our collective progress.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Link
                to="/volunteer"
                className="w-full sm:w-auto bg-primary text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-primary-dark transition-all shadow-2xl shadow-primary/20"
              >
                Become a Volunteer
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/20 text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-white/10 transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
