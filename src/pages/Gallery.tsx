import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY } from '../constants';
import { X, Maximize2, Filter } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | 'Events' | 'Campaigns' | 'Volunteers'>('All');

  const filteredGallery = filter === 'All' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === filter);

  const categories: ('All' | 'Events' | 'Campaigns' | 'Volunteers')[] = ['All', 'Events', 'Campaigns', 'Volunteers'];

  return (
    <div className="pt-0 pb-24">
      {/* Header - Cinematic */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920"
            alt="Gallery Header"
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
              Visual Archives
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-none">
              Moments of <span className="text-primary italic font-serif font-normal lowercase tracking-normal">Change</span>.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
              A glimpse into our activities, campaigns, and the incredible people who make our mission possible.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-500 ${
                filter === cat 
                  ? 'bg-primary text-white shadow-glow' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid - Refined */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative group cursor-pointer break-inside-avoid rounded-[2.5rem] overflow-hidden shadow-premium hover:shadow-glow transition-all duration-700"
                onClick={() => setSelectedImage(item.url)}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 text-center backdrop-blur-sm">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl flex items-center justify-center mb-6 scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Maximize2 className="text-white w-8 h-8" />
                  </div>
                  <h4 className="text-white font-display font-bold text-2xl mb-2 tracking-tight">{item.title}</h4>
                  <p className="text-primary font-bold text-[10px] uppercase tracking-[0.3em]">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox - Premium */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-slate-950/95 flex items-center justify-center p-6 md:p-20 backdrop-blur-xl"
              onClick={() => setSelectedImage(null)}
            >
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute top-10 right-10 w-14 h-14 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center text-white transition-all"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-8 h-8" />
              </motion.button>
              <motion.img
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                src={selectedImage}
                alt="Selected"
                className="max-w-full max-h-full rounded-[3rem] shadow-premium border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;
