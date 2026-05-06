import React from 'react';

interface ChipProps {
  label: string;
  color?: string;
  dot?: boolean;
  active?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'xs';
}

export function Chip({ label, color, dot, active, onClick, size = 'sm' }: ChipProps) {
  const isXs = size === 'xs';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-[6px] font-mono whitespace-nowrap transition-all
        ${isXs ? 'h-5 px-1.5 text-[10px]' : 'h-6 px-2 text-[11px]'}
        ${onClick ? 'cursor-pointer' : 'cursor-default'}
        ${active ? 'border border-white/20' : 'border border-transparent'}
      `}
      style={{
        background: color ? `${color}22` : 'rgba(255,255,255,0.06)',
        color: color || '#888888',
        ...(active ? { borderColor: color || 'rgba(255,255,255,0.2)' } : {}),
      }}
    >
      {dot && (
        <span
          className="shrink-0 rounded-full"
          style={{ width: isXs ? 5 : 6, height: isXs ? 5 : 6, background: color || '#888888' }}
        />
      )}
      {label}
    </button>
  );
}
