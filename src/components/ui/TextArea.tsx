import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, className = '', ...props }: TextAreaProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-mono text-[11px] text-muted uppercase tracking-wider">{label}</label>
      )}
      <textarea
        className={`w-full bg-surface-2 border border-white/10 rounded-[8px] px-3 py-2.5 font-sans text-sm text-text placeholder:text-dim focus:outline-none focus:border-accent transition-colors resize-none ${className}`}
        rows={3}
        {...props}
      />
    </div>
  );
}
