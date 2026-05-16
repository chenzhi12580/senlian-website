import React from 'react';
import { navigation, companyInfo, contactInfo } from '../../config/site';

const Footer: React.FC = () => {
  const quickLinks = navigation.filter((_, i) => i < 4);
  const moreLinks = navigation.filter((_, i) => i >= 4);

  return (
    <footer className="bg-gradient-to-b from-sen-primary-950 to-[#070e24] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* 公司信息 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sen-primary-400 to-sen-accent-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-bold font-display">{companyInfo.brandName}</span>
            </div>
            <p className="text-sen-cool-400 text-sm leading-relaxed">
              {companyInfo.description}
            </p>
          </div>

          {/* 快速入口 */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">快速入口</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href + item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-sen-cool-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 更多 */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">更多信息</h4>
            <ul className="space-y-2.5">
              {moreLinks.map((item) => (
                <li key={item.href + item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-sen-cool-400 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">联系我们</h4>
            <ul className="space-y-2.5 text-sm text-sen-cool-400">
              <li>电话：{contactInfo.phone}</li>
              <li>微信：{contactInfo.wechat}</li>
              <li>邮箱：{contactInfo.email}</li>
              <li>地址：{contactInfo.address}</li>
            </ul>
          </div>
        </div>

        {/* 底部分割线 */}
        <div className="mt-12 pt-8 border-t border-sen-primary-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-sen-cool-500">
              {companyInfo.copyright}
            </p>
            <p className="text-xs text-sen-cool-500">
              {companyInfo.icp}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
