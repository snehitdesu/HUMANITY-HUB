import React from 'react';
import { motion } from 'motion/react';
import { TEAM } from '../constants';
import { Target, Eye, Heart, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const About = () => {
  return (
    <div className="pt-0 pb-24 bg-white">
      {/* Header - Cinematic */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden mb-32">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1920"
            alt="About Header"
            className="w-full h-full object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-white" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-primary font-bold text-xs tracking-[0.3em] uppercase">
              Our Legacy
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-none">
              A Story of <br />
              <span className="text-primary italic font-serif font-normal lowercase tracking-normal">Hope</span> & Action.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
              Founded in 2015, Humanity Hub started with a simple mission: to bridge the gap between global resources and local needs. Today, we are a movement of thousands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission - Refined */}
      <section className="py-32 bg-slate-50 px-6 mb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-16 rounded-[4rem] shadow-premium space-y-10 relative overflow-hidden group border border-slate-100"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-[6rem] -z-0 transition-all duration-700 group-hover:w-56 group-hover:h-56" />
            <div className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center relative z-10 shadow-sm">
              <Eye className="w-12 h-12 text-primary" />
            </div>
            <div className="space-y-6 relative z-10">
              <h2 className="text-5xl font-display font-bold tracking-tight">Our Vision</h2>
              <p className="text-slate-500 leading-relaxed text-2xl font-light">
                A world where every individual has the tools, health, and environment necessary to reach their full potential, regardless of their birthplace.
              </p>
              <div className="pt-6 flex items-center gap-4 text-primary font-bold uppercase tracking-[0.2em] text-xs">
                <span>The Future We Build</span>
                <div className="h-[1px] w-12 bg-primary" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 text-white p-16 rounded-[4rem] shadow-premium space-y-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-bl-[6rem] -z-0 transition-all duration-700 group-hover:w-56 group-hover:h-56" />
            <div className="w-24 h-24 bg-primary rounded-[2rem] flex items-center justify-center relative z-10 shadow-glow">
              <Target className="w-12 h-12 text-white" />
            </div>
            <div className="space-y-6 relative z-10">
              <h2 className="text-5xl font-display font-bold tracking-tight">Our Mission</h2>
              <p className="text-white/60 leading-relaxed text-2xl font-light">
                To implement sustainable community-led projects that provide clean water, quality education, and environmental restoration to underserved populations globally.
              </p>
              <div className="pt-6 flex items-center gap-4 text-primary font-bold uppercase tracking-[0.2em] text-xs">
                <span>Our Daily Commitment</span>
                <div className="h-[1px] w-12 bg-primary" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* History Timeline - New */}
      <section className="px-6 mb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-6">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.4em]">Our Journey</span>
            <h3 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">Decade of Impact.</h3>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-200 hidden md:block" />
            
            <div className="space-y-24">
              {[
                { year: '2015', title: 'The Spark', desc: 'Humanity Hub was founded in a small garage with a vision to change the world through local empowerment.', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800' },
                { year: '2018', title: 'Going Global', desc: 'We expanded our operations to 5 countries, launching our first major clean water initiative in East Africa.', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800' },
                { year: '2021', title: 'Digital Revolution', desc: 'Launched our tech-driven education platform, reaching over 50,000 students in remote areas.', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800' },
                { year: '2024', title: 'Sustainable Future', desc: 'Achieved our goal of planting 1 million trees and established 100% renewable energy for all our field offices.', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={cn(
                    "flex flex-col md:flex-row items-center gap-12 md:gap-24",
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  )}
                >
                  <div className="md:w-1/2 space-y-6 text-center md:text-left">
                    <span className="text-8xl font-display font-bold text-slate-100 block leading-none">{item.year}</span>
                    <h4 className="text-3xl font-display font-bold tracking-tight">{item.title}</h4>
                    <p className="text-slate-500 text-lg font-light leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="md:w-1/2 relative">
                    <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-premium group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                    </div>
                    <div className={cn(
                      "absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border-4 border-primary shadow-glow z-20 hidden md:flex items-center justify-center",
                      i % 2 === 1 ? "-left-[78px]" : "-right-[78px]"
                    )}>
                      <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values - Grid */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Core Values</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-display font-bold tracking-tighter leading-none">The Principles That <br />Guide Our Impact.</h3>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Compassion', desc: 'Empathy is at the core of every decision we make.' },
              { icon: ShieldCheck, title: 'Integrity', desc: 'Transparency and accountability in all our actions.' },
              { icon: Target, title: 'Sustainability', desc: 'Building solutions that last for generations.' },
              { icon: Target, title: 'Innovation', desc: 'Using modern tech to solve age-old problems.' },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] border border-slate-100 hover:border-primary/20 hover:bg-white hover:shadow-premium transition-all group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors">
                  <value.icon className="w-7 h-7 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-2xl font-display font-bold mb-4 tracking-tight">{value.title}</h4>
                <p className="text-slate-500 leading-relaxed font-light">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section - Refined */}
      <section className="py-32 bg-slate-900 text-white px-6 rounded-[5rem] mx-6 overflow-hidden relative shadow-premium">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent blur-[120px]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24 space-y-6">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.4em]">The Visionaries</span>
            <h3 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">Meet the Team.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group"
              >
                <div className="relative h-[550px] rounded-[3.5rem] overflow-hidden mb-8 shadow-2xl border border-white/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />
                  
                  <div className="absolute bottom-10 left-10 right-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white/60 leading-relaxed font-light text-sm">{member.bio}</p>
                  </div>
                </div>
                <div className="space-y-2 text-center md:text-left px-6">
                  <h4 className="text-3xl font-display font-bold tracking-tight">{member.name}</h4>
                  <p className="text-primary font-bold uppercase tracking-[0.2em] text-[10px]">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
