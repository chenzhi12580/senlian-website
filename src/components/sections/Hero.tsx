import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, UserCheck, Building2, Bot, ArrowRight, ChevronRight } from 'lucide-react';
import { heroConfig, companyInfo } from '../../config/site';

const panelItems = [
  { icon: GraduationCap, title: '青少年AI成长', color: 'from-blue-500/20 to-blue-600/10' },
  { icon: UserCheck, title: '成人AI实战', color: 'from-emerald-500/20 to-emerald-600/10' },
  { icon: Building2, title: '政企AI培训', color: 'from-violet-500/20 to-violet-600/10' },
  { icon: Bot, title: '企业智能体开发', color: 'from-cyan-500/20 to-cyan-600/10' },
];

const Hero: React.FC = () => {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 lg:pt-0 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-sen-primary-200/30 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-sen-accent-500/10 blur-[100px]" />
        <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] rounded-full bg-sen-primary-300/20 blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(#3378fc 1px, transparent 1px), linear-gradient(90deg, #3378fc 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="section-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-12 lg:py-0">
          {/* 左侧文字区 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-flex items-center gap-2 bg-sen-primary-100 text-sen-primary-700 rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-sen-primary-500 animate-pulse" />
              {heroConfig.badge}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-sen-cool-900 leading-[1.1] tracking-tight font-display">
              {heroConfig.title}
            </h1>

            <p className="mt-6 text-base lg:text-lg text-sen-cool-500 leading-relaxed max-w-2xl">
              {heroConfig.subtitle}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center gap-2 bg-sen-primary-600 text-white font-medium px-7 py-3.5 rounded-xl hover:bg-sen-primary-700 hover:shadow-lg hover:shadow-sen-primary-600/20 transition-all duration-200"
              >
                {heroConfig.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('#scenes')}
                className="inline-flex items-center justify-center gap-2 bg-white text-sen-primary-600 font-medium border border-sen-primary-200 px-7 py-3.5 rounded-xl hover:bg-sen-primary-50 hover:border-sen-primary-300 transition-all duration-200"
              >
                {heroConfig.ctaSecondary}
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* 右侧模拟面板 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-sen-primary-950 to-sen-primary-900 rounded-2xl border border-sen-primary-400/15 shadow-2xl shadow-sen-primary-950/50 p-6 relative overflow-hidden">
                {/* 装饰光效 */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-sen-primary-400/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-sen-accent-500/10 rounded-full blur-3xl" />

                {/* 窗口标题栏 */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  </div>
                  <span className="text-xs text-sen-primary-300/60 ml-2 font-mono">{companyInfo.brandName} 服务平台</span>
                </div>

                {/* 四个入口 */}
                <div className="grid grid-cols-2 gap-3">
                  {panelItems.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                      className={`bg-gradient-to-br ${item.color} rounded-xl border border-sen-primary-400/10 p-5 hover:border-sen-primary-400/30 transition-all duration-300 cursor-pointer group`}
                    >
                      <item.icon className="w-8 h-8 text-sen-primary-300 mb-3 group-hover:text-sen-primary-200 transition-colors" />
                      <p className="text-sm font-medium text-sen-primary-100">{item.title}</p>
                      <p className="text-xs text-sen-primary-400/60 mt-1">点击进入 →</p>
                    </motion.div>
                  ))}
                </div>

                {/* 底部状态栏 */}
                <div className="mt-5 flex items-center justify-between text-xs text-sen-primary-400/40">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    系统运行中
                  </span>
                  <span className="font-mono">v0.1.0</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
