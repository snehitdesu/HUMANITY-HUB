import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, CreditCard, DollarSign, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState<string>('50');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDonate = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setStep(2);
  };

  const amounts = ['25', '50', '100', '250', '500'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6 text-slate-400" />
            </button>

            <div className="p-8 md:p-12">
              {step === 1 ? (
                <div className="space-y-8">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-primary fill-current" />
                    </div>
                    <h3 className="text-3xl font-display font-bold">Make a Donation</h3>
                    <p className="text-slate-500">Your contribution directly supports our global initiatives.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Select Amount ($)</label>
                    <div className="grid grid-cols-3 gap-3">
                      {amounts.map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt)}
                          className={cn(
                            "py-3 rounded-xl font-bold transition-all border-2",
                            amount === amt 
                              ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                              : "bg-slate-50 border-slate-100 text-slate-600 hover:border-primary/20"
                          )}
                        >
                          ${amt}
                        </button>
                      ))}
                      <div className="relative col-span-3">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold focus:outline-none focus:border-primary transition-all"
                          placeholder="Custom Amount"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-widest">Payment Method</label>
                    <div className="flex gap-4">
                      <button className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-primary bg-primary/5 text-primary font-bold">
                        <CreditCard className="w-5 h-5" /> Card
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-slate-100 bg-slate-50 text-slate-400 font-bold">
                        PayPal
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleDonate}
                    disabled={isProcessing || !amount}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isProcessing ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Donate ${amount} Now <ArrowRight className="w-5 h-5" /></>
                    )}
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 space-y-6">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-4xl font-display font-bold">Thank You!</h3>
                  <p className="text-slate-500 text-lg leading-relaxed max-w-xs mx-auto">
                    Your donation of <span className="font-bold text-slate-900">${amount}</span> has been processed. You've just helped light the path for someone in need.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold transition-all hover:bg-slate-800"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DonateModal;
