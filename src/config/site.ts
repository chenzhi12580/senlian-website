import type { CompanyInfo, ContactInfo, NavItem } from '../types';

export const companyInfo: CompanyInfo = {
  name: '森联智能科技',
  brandName: '森联 AI',
  slogan: '让AI真正进入学习、工作与组织管理',
  description: '森联专注于人工智能应用培训、智能体开发设计与企业智能化解决方案。面向学生、成人、企业、央国企、事业单位及政府机构，提供从AI认知普及、工具实训、办公提效，到智能体开发、知识库建设和流程自动化落地的一体化服务。',
  icp: '备案信息待补充',
  copyright: '© 2024 森联智能科技 版权所有',
  socialLinks: {
    wechat: '待补充',
    weibo: '待补充',
    douyin: '待补充',
    linkedin: '待补充',
  },
};

export const contactInfo: ContactInfo = {
  phone: '待补充',
  wechat: '待补充',
  address: '待补充',
  email: '待补充',
};

export const navigation: NavItem[] = [
  { label: '首页', href: '#home' },
  { label: 'AI培训', href: '#services' },
  { label: '政企培训', href: '#solutions' },
  { label: '智能体开发', href: '#scenes' },
  { label: '解决方案', href: '#solutions' },
  { label: '案例展示', href: '#cases' },
  { label: '关于森联', href: '#about' },
  { label: '联系我们', href: '#contact' },
];

export const heroConfig = {
  title: '让AI真正进入学习、工作与组织管理',
  subtitle: '森联专注于人工智能应用培训、智能体开发设计与企业智能化解决方案，面向学生、成人、企业、央国企、事业单位及政府机构，提供从AI认知普及、工具实训、办公提效，到智能体开发、知识库建设和流程自动化落地的一体化服务。',
  ctaPrimary: '咨询AI培训',
  ctaSecondary: '了解智能体开发',
  badge: '森联智能科技',
};

export const seoConfig = {
  title: '森联智能科技 - AI培训与智能化服务',
  description: '森联专注于人工智能应用培训、智能体开发设计与企业智能化解决方案。',
  keywords: 'AI培训,人工智能培训,企业AI培训,智能体开发,AI解决方案,森联智能科技',
};
