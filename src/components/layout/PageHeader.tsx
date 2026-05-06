import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div
      className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 border-b border-white/[0.06]"
      style={{ background: 'rgba(12,12,12,0.95)', backdropFilter: 'blur(8px)' }}
    >
      <div>
        <h1 className="font-mono text-sm font-semibold text-text uppercase tracking-widest leading-none">
          {title}
        </h1>
        {subtitle && (
          <p className="font-mono text-[10px] text-dim mt-0.5 uppercase tracking-wider">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
