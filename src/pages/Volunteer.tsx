import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CheckCircle2, Send, Heart, Calendar, MapPin, User, Phone, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const volunteerSchema = z.z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  address: z.string().min(5, 'Address is required'),
  skills: z.string().min(5, 'Please tell us about your skills'),
  availability: z.string().min(1, 'Please select your availability'),
});

type VolunteerFormValues = z.infer<typeof volunteerSchema>;

const Volunteer = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<VolunteerFormValues>({
    resolver: zodResolver(volunteerSchema),
  });

  const onSubmit = async (data: VolunteerFormValues) => {
    console.log('Form Data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitted(true);
  };

  return (
    <div className="pt-0 pb-24 min-h-screen bg-white">
      {/* Header - Cinematic */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1559027615-cd26735550b4?auto=format&fit=crop&q=80&w=1920"
            alt="Volunteer Header"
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
              Join the Movement
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white leading-none">
              Become a <span className="text-primary italic font-serif font-normal lowercase tracking-normal">Change</span> Maker.
            </h1>
            <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed font-light">
              Your time is the most valuable gift you can give. Join our global network of passionate individuals and help us build a more equitable world.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-16"
          >
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-xs font-bold text-primary uppercase tracking-[0.3em]">Why Volunteer?</span>
              </div>
              <h3 className="text-5xl font-display font-bold tracking-tighter leading-none">Small Actions, <br />Global Impact.</h3>
            </div>

            <div className="space-y-12">
              {[
                { icon: Heart, title: 'Meaningful Impact', desc: 'Work on projects that directly improve lives in underserved communities across the globe.' },
                { icon: Sparkles, title: 'Skill Development', desc: 'Gain hands-on experience in international development, logistics, and strategic leadership.' },
                { icon: Calendar, title: 'Flexible Commitment', desc: 'Choose projects that fit your lifestyle, from remote digital mentoring to on-field work.' },
              ].map((benefit, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:shadow-glow transition-all duration-500 shrink-0">
                    <benefit.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-display font-bold tracking-tight">{benefit.title}</h4>
                    <p className="text-slate-500 leading-relaxed font-light text-lg">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-12 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-premium">
              <div className="relative z-10 space-y-6">
                <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px]">Urgent Requirement</span>
                <h4 className="text-3xl font-display font-bold tracking-tight">Education Mentors Needed</h4>
                <p className="text-white/50 font-light text-lg leading-relaxed">We are looking for 20 remote mentors to support our digital learning initiative in Southeast Asia. Your expertise can change a life.</p>
                <button className="text-white font-bold flex items-center gap-3 hover:gap-6 transition-all group">
                  View Specific Roles <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-premium border border-slate-100 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                          <User className="w-3 h-3 text-primary" /> Full Name
                        </label>
                        <input
                          {...register('name')}
                          className={cn(
                            "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                            errors.name ? "border-red-500" : "border-slate-200 focus:border-primary"
                          )}
                          placeholder="John Doe"
                        />
                        {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.name.message}</p>}
                      </div>

                      <div className="space-y-3">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                          <Mail className="w-3 h-3 text-primary" /> Email Address
                        </label>
                        <input
                          {...register('email')}
                          className={cn(
                            "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                            errors.email ? "border-red-500" : "border-slate-200 focus:border-primary"
                          )}
                          placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                          <Phone className="w-3 h-3 text-primary" /> Phone Number
                        </label>
                        <input
                          {...register('phone')}
                          className={cn(
                            "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                            errors.phone ? "border-red-500" : "border-slate-200 focus:border-primary"
                          )}
                          placeholder="+1 (555) 000-0000"
                        />
                        {errors.phone && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.phone.message}</p>}
                      </div>

                      <div className="space-y-3">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                          <Calendar className="w-3 h-3 text-primary" /> Availability
                        </label>
                        <select
                          {...register('availability')}
                          className={cn(
                            "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10 appearance-none",
                            errors.availability ? "border-red-500" : "border-slate-200 focus:border-primary"
                          )}
                        >
                          <option value="">Select Option</option>
                          <option value="full-time">Full Time</option>
                          <option value="part-time">Part Time</option>
                          <option value="weekends">Weekends Only</option>
                          <option value="remote">Remote / Flexible</option>
                        </select>
                        {errors.availability && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.availability.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-primary" /> Residential Address
                      </label>
                      <input
                        {...register('address')}
                        className={cn(
                          "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10",
                          errors.address ? "border-red-500" : "border-slate-200 focus:border-primary"
                        )}
                        placeholder="123 Street, City, Country"
                      />
                      {errors.address && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.address.message}</p>}
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-primary" /> Skills & Experience
                      </label>
                      <textarea
                        {...register('skills')}
                        rows={5}
                        className={cn(
                          "w-full px-6 py-4 rounded-2xl bg-slate-50 border transition-all focus:outline-none focus:ring-4 focus:ring-primary/10 resize-none",
                          errors.skills ? "border-red-500" : "border-slate-200 focus:border-primary"
                        )}
                        placeholder="Tell us what you can contribute to our mission..."
                      />
                      {errors.skills && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider">{errors.skills.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-emerald-500 text-white font-bold py-5 rounded-2xl transition-all shadow-glow flex items-center justify-center gap-3 disabled:opacity-70 uppercase tracking-[0.2em] text-xs"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Submit Application <Send className="w-5 h-5" /></>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 space-y-8"
                  >
                    <div className="w-28 h-28 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow">
                      <CheckCircle2 className="w-14 h-14 text-primary" />
                    </div>
                    <h2 className="text-5xl font-display font-bold text-slate-900 tracking-tighter leading-none">Application <br />Received!</h2>
                    <p className="text-slate-500 text-xl leading-relaxed max-w-sm mx-auto font-light">
                      Thank you for your interest in joining Humanity Hub. Our team will review your application and get back to you within 3-5 business days.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-primary font-bold hover:underline uppercase tracking-[0.2em] text-xs"
                    >
                      Submit another application
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Volunteer;
