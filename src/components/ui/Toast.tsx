import React, { useEffect, useState } from 'react';

export interface ToastMessage {
  id: string;
  text: string;
}

interface ToastProps {
  message: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!message) { setVisible(false); return; }
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 150);
    }, 2200);
    return () => clearTimeout(t);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      style={{ bottom: 'calc(72px + env(safe-area-inset-bottom))' }}
    >
      <div
        className="font-mono text-xs text-text px-4 py-2.5 rounded-[8px] border border-white/10 whitespace-nowrap"
        style={{ background: '#1E1E1E' }}
      >
        {message.text}
      </div>
    </div>
  );
}
