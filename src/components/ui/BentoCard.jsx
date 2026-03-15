import React from 'react';
import { motion } from 'framer-motion';

export default function BentoCard({ children, title, icon: Icon, className = "" }) {
  return (
    <motion.section 
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`bento-card group ${className}`}
    >
      {title && (
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
            {Icon && <Icon size={18} className="text-primary" />}
          </div>
          <h3 className="font-black tracking-[0.25em] text-text-muted uppercase text-[10px]">
            {title}
          </h3>
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.section>
  );
}