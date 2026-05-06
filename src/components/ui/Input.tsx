import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-mono text-[11px] text-muted uppercase tracking-wider">{label}</label>
      )}
      <input
        className={`w-full bg-surface-2 border border-white/10 rounded-[8px] px-3 h-11 font-sans text-sm text-text placeholder:text-dim focus:outline-none focus:border-accent transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}
