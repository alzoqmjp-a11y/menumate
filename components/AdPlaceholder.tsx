import React from 'react';

interface AdPlaceholderProps {
  className?: string;
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ className = '' }) => {
  return (
    <div className={`w-full bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 py-6 my-6 ${className}`}>
      <span className="text-xs font-bold uppercase tracking-widest mb-1">Advertisement</span>
      <span className="text-sm">이곳에 구글 애드센스 광고가 표시됩니다</span>
      {/* 실제 배포 시에는 이곳에 Google AdSense 등의 스크립트를 삽입합니다. */}
    </div>
  );
};