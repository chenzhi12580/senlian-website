import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Workflow, Bot, Check } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { solutionLayers } from '../../config/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  GraduationCap,
  Workflow,
  Bot,
};

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="section-padding bg-gradient-to-b from-sen-cool-50 to-white">
      <div className="section-container">
        <SectionHeader
          badge="一体化服务"
          title="从培训到落地的一体化AI服务"
          subtitle="三层递进式服务体系，确保AI真正融入业务"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutionLayers.map((layer, index) => {
            const Icon = iconMap[layer.icon];
            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative bg-white rounded-2xl p-8 transition-all duration-300 ${
                  index === 0
                    ? 'border border-sen-cool-200/60 hover:shadow-[0_8px_30px_rgba(15,29,74,0.08)]'
                    : index === 1
                    ? 'border border-sen-primary-200/40 hover:shadow-[0_8px_30px_rgba(51,120,252,0.1)]'
                    : 'border-2 border-sen-primary-300/50 shadow-sm hover:shadow-[0_12px_40px_rgba(51,120,252,0.15)]'
                }`}
              >
                {/* 层级编号 */}
                <div className="absolute top-6 right-6 text-5xl font-bold text-sen-cool-100/80 font-display">
                  0{index + 1}
                </div>

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-sen-primary-50 flex items-center justify-center mb-5">
                    {Icon && <Icon className="w-6 h-6 text-sen-primary-600" />}
                  </div>
                  <h3 className="text-xl font-bold text-sen-cool-900 mb-2">{layer.title}</h3>
                  <p className="text-sm text-sen-primary-600 font-medium mb-5">{layer.subtitle}</p>
                  <ul className="space-y-3">
                    {layer.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-sen-primary-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-sen-cool-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
