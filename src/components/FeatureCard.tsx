import React, { memo } from 'react';
import { motion } from 'motion/react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const FeatureCard = memo(function FeatureCard({ icon, title, desc }: FeatureCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-[#0E1118] border border-[#1A202E] hover:border-[#FF6B00]/50 hover:bg-[#151A26] rounded-2xl p-8 transition-colors duration-300 group"
    >
      <div className="w-14 h-14 bg-[#1C202E] border border-[#2A3441] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#FF6B00]/10 group-hover:border-[#FF6B00]/30 transition-colors duration-300">
        <motion.div 
          className="flex items-center justify-center w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {icon}
        </motion.div>
      </div>
      <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 font-light leading-relaxed">{desc}</p>
    </motion.div>
  );
});

export default FeatureCard;
