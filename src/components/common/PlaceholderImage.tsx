import React from 'react';

interface PlaceholderImageProps {
  label: string;
  className?: string;
  aspectRatio?: string;
}

const PlaceholderImage: React.FC<PlaceholderImageProps> = ({
  label,
  className = '',
  aspectRatio = 'aspect-video',
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-sen-primary-50 via-sen-cool-50 to-sen-primary-100/30 border border-sen-cool-200/40 flex items-center justify-center ${aspectRatio} ${className}`}
    >
      {/* 点阵背景 */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #3378fc 0.5px, transparent 0.5px)',
          backgroundSize: '16px 16px',
        }}
      />
      {/* 仪表盘线框 SVG */}
      <svg viewBox="0 0 320 200" className="w-3/4 h-3/4 opacity-20" fill="none">
        <rect x="10" y="10" width="300" height="8" rx="4" fill="#3378fc" opacity="0.5" />
        <rect x="10" y="26" width="50" height="164" rx="4" fill="#3378fc" opacity="0.1" />
        <rect x="70" y="26" width="55" height="36" rx="4" fill="#3378fc" opacity="0.15" />
        <rect x="130" y="26" width="55" height="36" rx="4" fill="#3378fc" opacity="0.15" />
        <rect x="190" y="26" width="55" height="36" rx="4" fill="#3378fc" opacity="0.15" />
        <rect x="250" y="26" width="55" height="36" rx="4" fill="#3378fc" opacity="0.15" />
        <rect x="70" y="70" width="120" height="80" rx="4" fill="#3378fc" opacity="0.08" />
        <polyline points="80,130 100,110 120,120 140,95 160,105 180,85" stroke="#3378fc" strokeWidth="2" opacity="0.3" />
        <rect x="200" y="70" width="100" height="80" rx="4" fill="#3378fc" opacity="0.08" />
        <rect x="210" y="80" width="80" height="6" rx="3" fill="#3378fc" opacity="0.12" />
        <rect x="210" y="92" width="60" height="6" rx="3" fill="#3378fc" opacity="0.12" />
        <rect x="210" y="104" width="70" height="6" rx="3" fill="#3378fc" opacity="0.12" />
        <rect x="70" y="158" width="235" height="30" rx="4" fill="#3378fc" opacity="0.06" />
        <rect x="80" y="168" width="40" height="6" rx="3" fill="#3378fc" opacity="0.12" />
        <rect x="130" y="168" width="40" height="6" rx="3" fill="#3378fc" opacity="0.12" />
      </svg>
      {/* 标签 */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
        <span className="text-[10px] text-sen-cool-400 font-medium bg-white/70 backdrop-blur-sm px-2.5 py-1 rounded-md">
          此处预留：{label}
        </span>
        <span className="text-[10px] text-sen-cool-300 font-mono bg-white/50 px-2 py-0.5 rounded">
          MOCK
        </span>
      </div>
    </div>
  );
};

export default PlaceholderImage;
