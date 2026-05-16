// 业务模块
export interface ServiceModule {
  id: string;
  icon: string; // Lucide icon name
  title: string;
  description: string;
  tags: string[];
  link: string;
}

// 应用场景
export interface SceneItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// 案例
export interface CaseItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  isPlaceholder: boolean;
  placeholderNote: string;
}

// 解决方案层级
export interface SolutionLayer {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  features: string[];
}

// 导航项
export interface NavItem {
  label: string;
  href: string;
}

// 联系方式
export interface ContactInfo {
  phone: string;
  wechat: string;
  address: string;
  email: string;
}

// 公司信息
export interface CompanyInfo {
  name: string;
  brandName: string;
  slogan: string;
  description: string;
  icp: string;
  copyright: string;
  socialLinks: {
    wechat: string;
    weibo: string;
    douyin: string;
    linkedin: string;
  };
}

// 咨询表单
export interface ConsultFormData {
  name: string;
  phone: string;
  identityType: string;
  direction: string;
  description: string;
}

// 智能体消息
export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

// API 响应
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
