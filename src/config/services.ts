import type { ServiceModule, SceneItem, SolutionLayer, CaseItem } from '../types';

export const serviceModules: ServiceModule[] = [
  {
    id: 'youth-ai',
    icon: 'GraduationCap',
    title: '青少年AI能力培养',
    description: '从编程思维到AI工具应用，培养面向未来的核心竞争力，让孩子不只是会聊天，而是会用AI创造。',
    tags: ['编程思维', 'AI工具', '项目实战', '创造力'],
    link: '#contact',
  },
  {
    id: 'adult-ai',
    icon: 'UserCheck',
    title: '成人AI实战培训',
    description: '面向职场人和自由职业者，系统学习AI办公提效、内容创作、数据分析等实用技能，真正提升工作效率。',
    tags: ['办公提效', '内容创作', '数据分析', '实战项目'],
    link: '#contact',
  },
  {
    id: 'enterprise-ai',
    icon: 'Building2',
    title: '政企单位AI培训',
    description: '为央国企、事业单位、政府机构提供定制化AI培训方案，涵盖公文写作、数据处理、业务流程优化等场景。',
    tags: ['定制培训', '公文写作', '数据处理', '组织赋能'],
    link: '#contact',
  },
  {
    id: 'agent-dev',
    icon: 'Bot',
    title: '企业智能体开发设计',
    description: '为企业量身打造AI智能体，包括知识库问答、客服助手、文档处理、流程自动化等，让AI真正融入业务。',
    tags: ['智能体', '知识库', '流程自动化', '定制开发'],
    link: '#contact',
  },
];

export const problems = [
  {
    id: 'p1',
    icon: 'UserX',
    title: '个人不知道如何用AI提升学习和工作效率',
  },
  {
    id: 'p2',
    icon: 'Building',
    title: '企业想用AI但不知道从哪里开始',
  },
  {
    id: 'p3',
    icon: 'BookOpen',
    title: '单位需要AI培训但缺少系统课程',
  },
  {
    id: 'p4',
    icon: 'Repeat',
    title: '业务流程重复繁琐，缺少智能化工具',
  },
];

export const solutionLayers: SolutionLayer[] = [
  {
    id: 'layer1',
    icon: 'GraduationCap',
    title: 'AI认知与培训',
    subtitle: '从零到一建立AI能力',
    features: ['AI基础认知课程', '工具实操培训', '场景化案例教学', '考核与认证体系'],
  },
  {
    id: 'layer2',
    icon: 'Workflow',
    title: '工具与工作流建设',
    subtitle: '让AI进入日常工作',
    features: ['AI办公工具部署', '业务流程梳理', '知识库搭建', '工作流自动化设计'],
  },
  {
    id: 'layer3',
    icon: 'Bot',
    title: '智能体开发与落地',
    subtitle: '让AI真正做事',
    features: ['企业智能体定制开发', '知识库问答系统', '客服与咨询助手', '数据整理与报表生成'],
  },
];

export const sceneItems: SceneItem[] = [
  { id: 's1', icon: 'Monitor', title: 'AI办公提效培训', description: '系统培训AI工具在办公场景的高效应用' },
  { id: 's2', icon: 'FileText', title: 'AI公文与材料辅助写作', description: '智能辅助公文、报告、材料的撰写与润色' },
  { id: 's3', icon: 'Presentation', title: 'AI课件与PPT生成', description: '利用AI快速生成专业课件与演示文稿' },
  { id: 's4', icon: 'Database', title: 'AI知识库问答系统', description: '搭建企业专属知识库，实现智能问答' },
  { id: 's5', icon: 'Headphones', title: 'AI客服与咨询助手', description: '部署智能客服系统，提升服务效率' },
  { id: 's6', icon: 'BarChart3', title: 'AI招生与用户分析助手', description: '利用AI进行用户画像分析与招生策略优化' },
  { id: 's7', icon: 'FileSearch', title: 'AI企业内部文档助手', description: '智能检索、整理、总结企业内部文档' },
  { id: 's8', icon: 'Workflow', title: 'AI流程自动化助手', description: '自动化重复性业务流程，释放人力' },
  { id: 's9', icon: 'Users', title: 'AI员工培训平台', description: '搭建智能化员工培训与考核系统' },
  { id: 's10', icon: 'Sheet', title: 'AI数据整理与报表生成', description: '智能整理数据并自动生成分析报表' },
];

export const caseItems: CaseItem[] = [
  {
    id: 'case1',
    title: '学生完成个人网页作品',
    description: '初中学生通过AI培训课程，独立完成了一个展示个人作品的网页项目，涵盖设计、代码生成与优化。',
    tags: ['青少年AI', '项目实战', '网页开发'],
    isPlaceholder: true,
    placeholderNote: '示例案例 / 待替换真实案例',
  },
  {
    id: 'case2',
    title: '成人完成AI办公自动化流程',
    description: '职场学员通过AI实战培训，搭建了完整的办公自动化流程，将日报、周报、数据整理等重复工作自动化。',
    tags: ['成人AI', '办公自动化', '效率提升'],
    isPlaceholder: true,
    placeholderNote: '示例案例 / 待替换真实案例',
  },
  {
    id: 'case3',
    title: '单位开展AI应用专题培训',
    description: '某事业单位邀请森联开展为期三天的AI应用专题培训，覆盖公文写作、数据处理、智能问答等场景。',
    tags: ['政企培训', '专题培训', '公文写作'],
    isPlaceholder: true,
    placeholderNote: '示例案例 / 待替换真实案例',
  },
  {
    id: 'case4',
    title: '企业搭建内部知识库问答助手',
    description: '某企业部署了森联开发的内部知识库问答智能体，员工可通过自然语言快速查询制度、流程与文档。',
    tags: ['智能体', '知识库', '企业应用'],
    isPlaceholder: true,
    placeholderNote: '示例案例 / 待替换真实案例',
  },
  {
    id: 'case5',
    title: '商家部署智能客服与内容生成助手',
    description: '某电商企业接入森联智能体解决方案，实现7x24小时智能客服与营销内容自动生成。',
    tags: ['智能体', '智能客服', '内容生成'],
    isPlaceholder: true,
    placeholderNote: '示例案例 / 待替换真实案例',
  },
];

export const advantages = [
  {
    id: 'a1',
    icon: 'Target',
    title: '懂培训，也懂落地',
    description: '不只是教你"会用AI工具"，而是帮你"用AI做出结果"。',
  },
  {
    id: 'a2',
    icon: 'Users',
    title: '懂个人成长，也懂组织需求',
    description: '从学生到企业，从个人能力到组织效率，都有对应方案。',
  },
  {
    id: 'a3',
    icon: 'Wrench',
    title: '懂AI工具，也懂业务流程',
    description: '不只是推荐工具，而是深入业务场景做定制化方案。',
  },
  {
    id: 'a4',
    icon: 'TrendingUp',
    title: '懂长期建设，而不是一次性课程',
    description: '从培训到工具，从工具到智能体，提供持续进化的服务。',
  },
];

export const identityOptions = [
  '学生家长',
  '成人学员',
  '企业客户',
  '政企单位',
  '其他',
];

export const directionOptions = [
  'AI培训',
  '政企培训',
  '智能体开发',
  '企业解决方案',
  '其他',
];
