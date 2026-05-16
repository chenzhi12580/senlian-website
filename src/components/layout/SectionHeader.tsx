import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, badge, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`text-center max-w-3xl mx-auto mb-12 lg:mb-16 ${className}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 border-l-2 border-sen-primary-500 pl-3 text-xs font-semibold text-sen-primary-600 uppercase tracking-wider mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl lg:text-4xl font-bold text-sen-cool-900 leading-tight font-display">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-sen-cool-500 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
