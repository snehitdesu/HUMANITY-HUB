import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowRight, Filter } from 'lucide-react';

interface ProjectCardProps {
  project: any;
  index: number;
  key?: string | number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const cardRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group"
    >
      <div className="relative h-[600px] rounded-[3rem] overflow-hidden mb-10 shadow-premium">
        <motion.img
          style={{ y }}
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
        
        <div className="absolute top-10 left-10">
          <span className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-bold uppercase tracking-[0.2em]">
            {project.category}
          </span>
        </div>

        <div className="absolute bottom-12 left-12 right-12 space-y-6">
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter leading-none">
            {project.title}
          </h3>
          <p className="text-white/60 text-lg font-light line-clamp-2 max-w-md leading-relaxed">
            {project.description}
          </p>
          <div className="pt-6 flex items-center justify-between border-t border-white/10">
            <div className="space-y-1">
              <p className="text-primary font-bold text-[10px] uppercase tracking-[0.3em]">Impact Achieved</p>
              <p className="text-white font-display text-2xl font-bold tracking-tight">{project.impact}</p>
            </div>
            <button className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-glow group-hover:scale-110 transition-transform duration-500">
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Works = () => {
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="pt-0 pb-24">
      {/* Header - Cinematic */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-32">
        <motion.div 
          style={{ y: headerY }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920"
            alt="Works Header"
            className="w-full h-full object-cover brightness-[0.3] scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-white" />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <span className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-primary font-bold text-xs tracking-[0.3em] uppercase">
              Our Initiatives
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-none">
              Our <span className="text-primary italic font-serif font-normal lowercase tracking-normal">Impact</span> Works.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
              Explore the projects that are changing lives and restoring our planet. Every initiative is a step towards a better world.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filters & Title */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Global Portfolio</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-display font-bold tracking-tighter leading-none">Transforming Vision <br />into Reality.</h3>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 px-8 py-4 rounded-full border border-slate-200 font-bold text-sm uppercase tracking-widest hover:bg-slate-50 transition-all group">
              <Filter className="w-4 h-4 text-primary group-hover:rotate-180 transition-transform duration-500" /> 
              Filter Projects
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Impact Summary - Refined */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 bg-slate-900 rounded-[4rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-premium"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary rounded-full blur-[150px]" />
            <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-emerald-500 rounded-full blur-[150px]" />
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto space-y-12">
            <div className="flex flex-col items-center gap-6">
              <span className="text-primary font-bold text-xs uppercase tracking-[0.4em]">Measurable Change</span>
              <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.85]">Driven by Data, <br /><span className="text-primary italic font-serif font-normal lowercase tracking-normal">inspired</span> by People.</h2>
            </div>
            <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light max-w-2xl mx-auto">
              We track every dollar and every hour spent to ensure maximum efficiency. Our goal is not just to help, but to empower communities to thrive independently.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16 pt-12 border-t border-white/5">
              <div className="space-y-2">
                <p className="text-5xl md:text-6xl font-display font-bold text-primary tracking-tighter">92%</p>
                <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Efficiency Rate</p>
              </div>
              <div className="space-y-2">
                <p className="text-5xl md:text-6xl font-display font-bold text-primary tracking-tighter">150+</p>
                <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Local Partners</p>
              </div>
              <div className="col-span-2 md:col-span-1 space-y-2">
                <p className="text-5xl md:text-6xl font-display font-bold text-primary tracking-tighter">24/7</p>
                <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]">Global Support</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Works;
