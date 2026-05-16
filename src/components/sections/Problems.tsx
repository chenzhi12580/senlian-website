import React from 'react';
import { motion } from 'framer-motion';
import { UserX, Building, BookOpen, Repeat } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { problems } from '../../config/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  UserX,
  Building,
  BookOpen,
  Repeat,
};

const Problems: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <SectionHeader
          badge="我们解决的问题"
          title={'我们解决的不只是"会不会用AI"，而是"能不能真正用AI做事"'}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {problems.map((problem) => {
            const Icon = iconMap[problem.icon];
            return (
              <motion.div
                key={problem.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="flex items-start gap-4 bg-sen-cool-50 rounded-2xl p-6 border border-sen-cool-200/40"
              >
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
                  {Icon && <Icon className="w-5 h-5 text-sen-primary-600" />}
                </div>
                <p className="text-base text-sen-cool-700 font-medium leading-relaxed">
                  {problem.title}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Problems;
