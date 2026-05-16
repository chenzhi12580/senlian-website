import React from 'react';
import { motion } from 'framer-motion';
import {
  Monitor, FileText, Presentation, Database, Headphones,
  BarChart3, FileSearch, Workflow, Users, Sheet,
} from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { sceneItems } from '../../config/services';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Monitor, FileText, Presentation, Database, Headphones,
  BarChart3, FileSearch, Workflow, Users, Sheet,
};

const Scenes: React.FC = () => {
  return (
    <section id="scenes" className="section-padding">
      <div className="section-container">
        <SectionHeader
          badge="应用场景"
          title="典型应用场景"
          subtitle="覆盖培训、办公、客服、数据分析等企业核心业务场景"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {sceneItems.map((scene) => {
            const Icon = iconMap[scene.icon];
            return (
              <motion.div
                key={scene.id}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="bg-white rounded-xl border border-sen-cool-200/50 p-5 hover:shadow-md hover:border-sen-primary-200/50 transition-all duration-200 text-center group"
              >
                <div className="w-10 h-10 rounded-lg bg-sen-primary-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-sen-primary-100 transition-colors">
                  {Icon && <Icon className="w-5 h-5 text-sen-primary-600" />}
                </div>
                <h4 className="text-sm font-semibold text-sen-cool-900 mb-1.5">{scene.title}</h4>
                <p className="text-xs text-sen-cool-500 leading-relaxed">{scene.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Scenes;
