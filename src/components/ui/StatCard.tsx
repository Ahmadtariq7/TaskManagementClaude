import React from 'react';

interface StatCardProps {
  label: string;
  value: number;
  color: string;
  pulse?: boolean;
}

export function StatCard({ label, value, color, pulse }: StatCardProps) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-card border py-3"
      style={{ background: '#141414', borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center gap-1">
        {pulse && value > 0 && (
          <span
            className="animate-pulseDot rounded-full"
            style={{ width: 6, height: 6, background: color, display: 'inline-block' }}
          />
        )}
        <span className="font-mono text-2xl font-semibold leading-none" style={{ color }}>
          {value}
        </span>
      </div>
      <span className="font-mono text-[10px] text-muted uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}
