import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import PlaceholderImage from '../common/PlaceholderImage';
import { caseItems } from '../../config/services';
import type { CaseItem } from '../../types';

const caseIcons: Record<string, { label: string; icon: string }> = {
  case1: { label: '学生作品展示图', icon: 'student' },
  case2: { label: '办公自动化场景图', icon: 'office' },
  case3: { label: '政企培训场景图', icon: 'enterprise' },
  case4: { label: '智能体系统截图', icon: 'agent' },
  case5: { label: '智能客服场景图', icon: 'service' },
};

const Cases: React.FC = () => {
  return (
    <section id="cases" className="section-padding bg-white">
      <div className="section-container">
        <SectionHeader
          badge="案例展示"
          title="场景案例"
          subtitle="从学习到落地，每个案例都是真实业务场景的缩影"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {caseItems.map((item: CaseItem, index: number) => {
            const caseConfig = caseIcons[item.id] || { label: '案例展示图', icon: 'default' };
            return (
              <motion.div
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className={`group bg-white rounded-2xl border border-sen-cool-200/60 overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(15,29,74,0.08)] hover:-translate-y-1 ${
                  index >= 3 ? 'lg:col-span-1' : ''
                }`}
              >
                <div className="relative">
                  <PlaceholderImage
                    label={caseConfig.label}
                    aspectRatio="aspect-[16/10]"
                  />
                  {item.isPlaceholder && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-2.5 py-1 rounded-full">
                      <AlertCircle className="w-3 h-3" />
                      {item.placeholderNote}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-sen-cool-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-sen-cool-500 leading-relaxed mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-sen-cool-500 bg-sen-cool-100 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Cases;
