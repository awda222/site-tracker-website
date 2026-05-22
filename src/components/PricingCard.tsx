import React, { memo } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: string;
  description: string;
  features: readonly string[];
  isPopular: boolean;
  onLaunch: () => void;
}

const PricingCard = memo(function PricingCard({ 
  title, 
  subtitle, 
  price, 
  description, 
  features, 
  isPopular, 
  onLaunch 
}: PricingCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8, boxShadow: isPopular ? "0 0 30px rgba(255,107,0,0.2)" : "0 0 20px rgba(255,255,255,0.05)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative bg-[#0E1118] border ${isPopular ? 'border-[#FF6B00]' : 'border-[#1A202E]'} rounded-2xl p-8 transition-colors duration-300 flex flex-col`}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF6B00] text-black text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">
          Most Popular
        </div>
      )}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{title}</h3>
        <p className="text-[#FF6B00] font-medium mb-4">{subtitle}</p>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-slate-400 font-medium text-xs">INR</span>
          <span className="text-5xl font-black text-white">{price}</span>
          <span className="text-slate-500 font-light text-sm">/mo</span>
        </div>
        <p className="text-slate-400 text-sm">{description}</p>
      </div>

      <div className="flex-1">
        <ul className="space-y-4 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onLaunch}
        className={`w-full py-4 rounded-xl font-bold tracking-widest uppercase text-sm transition-colors text-center block focus:outline-none focus:ring-4 focus:ring-offset-4 focus:ring-offset-[#0E1118] ${
          isPopular 
            ? 'bg-[#FF6B00] hover:bg-[#FF8C42] text-black shadow-[0_0_15px_rgba(255,107,0,0.3)] focus:ring-[#FF6B00]' 
            : 'bg-[#1C202E] hover:bg-[#2A3441] text-white border border-[#232E48] focus:ring-white'
        }`}
      >
        Get Started
      </motion.button>
    </motion.div>
  );
});

export default PricingCard;
