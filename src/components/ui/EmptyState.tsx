import React from 'react';

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="text-4xl mb-3 opacity-40">{icon}</div>}
      <p className="font-mono text-sm text-muted uppercase tracking-wider mb-1">{title}</p>
      {subtitle && <p className="font-sans text-xs text-dim mb-4">{subtitle}</p>}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="font-mono text-xs text-accent border border-accent/30 rounded-[8px] px-4 h-9 mt-2 active:scale-95 transition-transform"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
