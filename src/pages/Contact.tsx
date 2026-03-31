import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '../lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    console.log('Contact Data:', data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Using a custom modal or toast would be better, but for now, let's just reset
    reset();
  };

  return (
    <div className="pt-0 pb-24 bg-white">
      {/* Header - Cinematic */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=1920"
            alt="Contact Header"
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
              Get In Touch
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-none">
              Let's Start a <span className="text-primary italic font-serif font-normal lowercase tracking-normal">Conversation</span>.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
              Have questions about our projects or want to partner with us? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-12"
          >
            <div className="bg-slate-900 text-white p-12 rounded-[3rem] space-y-12 relative overflow-hidden shadow-premium">
              <div className="relative z-10 space-y-10">
                <div className="space-y-4">
                  <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px]">Contact Details</span>
                  <h3 className="text-3xl font-display font-bold tracking-tight">Reach Out Directly</h3>
                </div>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-5 group">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                      <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Call Us</p>
                      <p className="text-xl font-medium tracking-tight">+1 (555) 000-1234</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                      <Mail className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Email Us</p>
                      <p className="text-xl font-medium tracking-tight">hello@humanityhub.org</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                      <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Visit Us</p>
                      <p className="text-xl font-medium tracking-tight leading-relaxed">123 Global Impact Way,<br />San Francisco, CA 94103</p>
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/10">
                  <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 mb-6">Follow Our Journey</h4>
                  <div className="flex gap-6">
                    {['Instagram', 'Twitter', 'Facebook'].map((social) => (
                      <a key={social} href="#" className="text-white/50 hover:text-primary transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[120px] rounded-full" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-4 hover:bg-white hover:shadow-premium transition-all duration-500">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-display font-bold tracking-tight">Office Hours</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">Mon - Fri: 9am - 6pm<br />Sat - Sun: Closed</p>
              </div>
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 space-y-4 hover:bg-white hover:shadow-premium transition-all duration-500">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-display font-bold tracking-tight">Global Support</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">Available 24/7 for<br />urgent field needs.</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-premium border border-slate-100">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Full Name</label>
                    <input
                      {...register('name')}
                      className={cn(
                        "w-full px-8 py-5 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                        errors.name ? "border-red-500" : "border-slate-200 focus:border-primary"
                      )}
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.name.message}</p>}
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Email Address</label>
                    <input
                      {...register('email')}
                      className={cn(
                        "w-full px-8 py-5 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                        errors.email ? "border-red-500" : "border-slate-200 focus:border-primary"
                      )}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Subject</label>
                  <input
                    {...register('subject')}
                    className={cn(
                      "w-full px-8 py-5 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                      errors.subject ? "border-red-500" : "border-slate-200 focus:border-primary"
                    )}
                    placeholder="How can we help you today?"
                  />
                  {errors.subject && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.subject.message}</p>}
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Message</label>
                  <textarea
                    {...register('message')}
                    rows={7}
                    className={cn(
                      "w-full px-8 py-5 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10 resize-none",
                      errors.message ? "border-red-500" : "border-slate-200 focus:border-primary"
                    )}
                    placeholder="Tell us more about your inquiry or potential partnership..."
                  />
                  {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-emerald-500 text-white font-bold py-6 rounded-2xl transition-all shadow-glow flex items-center justify-center gap-4 disabled:opacity-70 uppercase tracking-[0.3em] text-xs"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Send Message <Send className="w-5 h-5" /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map Section - Refined */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 h-[600px] bg-slate-100 rounded-[4rem] overflow-hidden relative group shadow-premium"
        >
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1920"
            alt="Map Placeholder"
            className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-white/80 backdrop-blur-2xl p-12 rounded-[3rem] shadow-premium text-center space-y-6 max-w-md border border-white/20">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto shadow-glow">
                <MapPin className="w-10 h-10 text-primary" />
              </div>
              <h4 className="text-3xl font-display font-bold tracking-tight">Our Headquarters</h4>
              <p className="text-slate-500 font-light text-lg">123 Global Impact Way, <br />San Francisco, CA 94103</p>
              <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary transition-all duration-500">
                Open in Google Maps
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
