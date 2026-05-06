import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import type { Brand } from '../../lib/storage';
import { generateId, isoNow } from '../../lib/utils';
import { BRAND_COLORS } from '../../lib/constants';

interface BrandFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (brand: Brand) => void;
  onDelete?: (id: string) => void;
  initial?: Brand | null;
}

export function BrandForm({ open, onClose, onSave, onDelete, initial }: BrandFormProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState<string>(BRAND_COLORS[0].hex);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (open) {
      if (initial) {
        setName(initial.name);
        setColor(initial.color);
        setActive(initial.active);
      } else {
        setName('');
        setColor(BRAND_COLORS[0].hex);
        setActive(true);
      }
    }
  }, [open, initial]);

  function handleSave() {
    if (!name.trim()) return;
    const brand: Brand = initial
      ? { ...initial, name, color, active }
      : { id: generateId(), name, color, active: true, createdAt: isoNow() };
    onSave(brand);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Brand' : 'Add Brand'}>
      <div className="flex flex-col gap-4">
        <Input
          label="Brand Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Brand name"
          autoFocus
        />

        {/* Color picker */}
        <div>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mb-2">Color</p>
          <div className="flex flex-wrap gap-2">
            {BRAND_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => setColor(c.hex)}
                className="rounded-full transition-all"
                style={{
                  width: 32,
                  height: 32,
                  background: c.hex,
                  outline: color === c.hex ? `3px solid ${c.hex}` : '3px solid transparent',
                  outlineOffset: 2,
                }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {initial && (
          <div className="flex items-center justify-between py-1">
            <span className="font-mono text-xs text-muted uppercase tracking-wider">Active</span>
            <button
              type="button"
              onClick={() => setActive((v) => !v)}
              className="relative w-11 h-6 rounded-full transition-all"
              style={{ background: active ? '#C03030' : '#2A2A2A' }}
            >
              <span
                className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all"
                style={{ left: active ? 24 : 2 }}
              />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={!name.trim()}
          className="w-full h-12 rounded-[10px] font-mono text-sm font-semibold uppercase tracking-wider text-white active:scale-95 transition-all disabled:opacity-40"
          style={{ background: '#C03030' }}
        >
          {initial ? 'Update Brand' : 'Add Brand'}
        </button>

        {initial && onDelete && (
          <button
            type="button"
            onClick={() => { onDelete(initial.id); onClose(); }}
            className="w-full h-10 font-mono text-xs text-accent/70 hover:text-accent transition-colors uppercase tracking-wider"
          >
            Delete Brand
          </button>
        )}
      </div>
    </Modal>
  );
}
