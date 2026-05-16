import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, UserCheck, Building2, Bot, ChevronRight } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { serviceModules } from '../../config/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  GraduationCap,
  UserCheck,
  Building2,
  Bot,
};

const Services: React.FC = () => {
  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section-padding">
      <div className="section-container">
        <SectionHeader
          badge="我们的服务"
          title="森联服务体系"
          subtitle="从AI认知培训到智能体落地，覆盖个人、企业和组织的全链路AI服务"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {serviceModules.map((module) => {
            const Icon = iconMap[module.icon];
            return (
              <motion.div
                key={module.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="group bg-white rounded-2xl border border-sen-cool-200/60 p-8 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(15,29,74,0.08)] hover:border-sen-primary-200/60 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-sen-primary-50 flex items-center justify-center mb-5 group-hover:bg-sen-primary-100 transition-colors">
                  {Icon && <Icon className="w-6 h-6 text-sen-primary-600" />}
                </div>
                <h3 className="text-lg font-semibold text-sen-cool-900 mb-3">{module.title}</h3>
                <p className="text-sm text-sen-cool-500 leading-relaxed mb-4">{module.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {module.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-sen-primary-600 bg-sen-primary-50 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-1.5 text-sen-primary-600 font-medium text-sm hover:text-sen-primary-700 transition-colors duration-200"
                >
                  了解更多
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
