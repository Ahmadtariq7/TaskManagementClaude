import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import type { Member } from '../../lib/storage';
import { generateId, isoNow } from '../../lib/utils';
import { ROLES, AVATARS } from '../../lib/constants';

interface MemberFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (member: Member) => void;
  onDelete?: (id: string) => void;
  initial?: Member | null;
}

export function MemberForm({ open, onClose, onSave, onDelete, initial }: MemberFormProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState<string>(ROLES[0]);
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (open) {
      if (initial) {
        setName(initial.name);
        setRole(initial.role);
        setAvatar(initial.avatar);
        setActive(initial.active);
      } else {
        setName('');
        setRole(ROLES[0]);
        setAvatar(AVATARS[0]);
        setActive(true);
      }
    }
  }, [open, initial]);

  function handleSave() {
    if (!name.trim()) return;
    const member: Member = initial
      ? { ...initial, name, role, avatar, active }
      : { id: generateId(), name, role, avatar, active: true, createdAt: isoNow() };
    onSave(member);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Member' : 'Add Member'}>
      <div className="flex flex-col gap-4">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          autoFocus
        />
        <Select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={ROLES.map((r) => ({ value: r, label: r }))}
        />

        {/* Avatar picker */}
        <div>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mb-2">Avatar</p>
          <div className="grid grid-cols-10 gap-1.5">
            {AVATARS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAvatar(a)}
                className="flex items-center justify-center text-xl rounded-[6px] transition-all"
                style={{
                  height: 36,
                  background: avatar === a ? 'rgba(192,48,48,0.2)' : 'rgba(255,255,255,0.04)',
                  border: avatar === a ? '1px solid #C03030' : '1px solid transparent',
                }}
              >
                {a}
              </button>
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
          {initial ? 'Update Member' : 'Add Member'}
        </button>

        {initial && onDelete && (
          <button
            type="button"
            onClick={() => { onDelete(initial.id); onClose(); }}
            className="w-full h-10 font-mono text-xs text-accent/70 hover:text-accent transition-colors uppercase tracking-wider"
          >
            Delete Member
          </button>
        )}
      </div>
    </Modal>
  );
}
