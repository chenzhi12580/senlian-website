import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Wrench, TrendingUp } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { advantages } from '../../config/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Target,
  Users,
  Wrench,
  TrendingUp,
};

const WhyUs: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-gradient-to-b from-white to-sen-cool-50">
      <div className="section-container">
        <SectionHeader
          badge="为什么选择森联"
          title="为什么选择森联"
          subtitle="不只是培训公司，而是AI能力建设的长期合作伙伴"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {advantages.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-sen-cool-200/60 border-l-4 border-l-sen-primary-500 p-8 hover:shadow-[0_8px_30px_rgba(15,29,74,0.08)] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sen-primary-600 flex items-center justify-center shrink-0">
                    {Icon && <Icon className="w-6 h-6 text-white" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-sen-cool-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-sen-cool-500 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
