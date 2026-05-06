import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import type { Task, Member, Brand } from '../../lib/storage';
import { generateId, isoNow, formatDateTime } from '../../lib/utils';
import { STATUSES, PRIORITIES } from '../../lib/constants';

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete?: (id: string) => void;
  initial?: Task | null;
  members: Member[];
  brands: Brand[];
  defaultStatus?: Task['status'];
}

const EMPTY: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completedAt' | 'archived' | 'activityLog'> = {
  title: '',
  description: '',
  assigneeId: '',
  brandId: '',
  status: 'todo',
  priority: 'medium',
  deadline: '',
};

export function TaskForm({ open, onClose, onSave, onDelete, initial, members, brands, defaultStatus }: TaskFormProps) {
  const [form, setForm] = useState({ ...EMPTY });

  useEffect(() => {
    if (open) {
      if (initial) {
        setForm({
          title: initial.title,
          description: initial.description,
          assigneeId: initial.assigneeId,
          brandId: initial.brandId,
          status: initial.status,
          priority: initial.priority,
          deadline: initial.deadline,
        });
      } else {
        setForm({ ...EMPTY, status: defaultStatus ?? 'todo' });
      }
    }
  }, [open, initial, defaultStatus]);

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function handleSave() {
    if (!form.title.trim()) return;
    const now = isoNow();

    if (initial) {
      const log = [...initial.activityLog];
      if (form.status !== initial.status) {
        log.push({ action: `Status changed to ${form.status.replace('_', ' ')}`, timestamp: now });
      }
      if (form.assigneeId !== initial.assigneeId) {
        const m = members.find((m) => m.id === form.assigneeId);
        log.push({ action: `Assigned to ${m?.name ?? 'Unassigned'}`, timestamp: now });
      }
      const task: Task = {
        ...initial,
        ...form,
        updatedAt: now,
        completedAt: form.status === 'done' ? (initial.completedAt ?? now) : null,
        activityLog: log,
      };
      onSave(task);
    } else {
      const task: Task = {
        id: generateId(),
        ...form,
        createdAt: now,
        updatedAt: now,
        completedAt: form.status === 'done' ? now : null,
        archived: false,
        activityLog: [{ action: 'Task created', timestamp: now }],
      };
      onSave(task);
    }
    onClose();
  }

  const activeMembers = members.filter((m) => m.active);
  const activeBrands = brands.filter((b) => b.active);

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Task' : 'New Task'}>
      <div className="flex flex-col gap-4">
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="Task title"
          autoFocus
        />
        <TextArea
          label="Brief / Notes"
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          placeholder="Optional notes"
        />
        <Select
          label="Assign To"
          value={form.assigneeId}
          onChange={(e) => set('assigneeId', e.target.value)}
          options={[
            { value: '', label: 'Unassigned' },
            ...activeMembers.map((m) => ({ value: m.id, label: `${m.avatar} ${m.name}` })),
          ]}
        />
        <Select
          label="Brand"
          value={form.brandId}
          onChange={(e) => set('brandId', e.target.value)}
          options={[
            { value: '', label: 'No Brand' },
            ...activeBrands.map((b) => ({ value: b.id, label: b.name })),
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Priority"
            value={form.priority}
            onChange={(e) => set('priority', e.target.value)}
            options={PRIORITIES.map((p) => ({ value: p.value, label: p.label }))}
          />
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => set('status', e.target.value)}
            options={STATUSES.map((s) => ({ value: s.value, label: s.label }))}
          />
        </div>
        <Input
          label="Deadline"
          type="date"
          value={form.deadline}
          onChange={(e) => set('deadline', e.target.value)}
        />

        {/* Activity log (edit only) */}
        {initial && initial.activityLog.length > 0 && (
          <div className="mt-1">
            <p className="font-mono text-[11px] text-muted uppercase tracking-wider mb-2">Activity</p>
            <div className="flex flex-col gap-1.5">
              {[...initial.activityLog].reverse().slice(0, 5).map((entry, i) => (
                <div key={i} className="flex justify-between gap-2">
                  <span className="font-sans text-xs text-muted">{entry.action}</span>
                  <span className="font-mono text-[10px] text-dim shrink-0">{formatDateTime(entry.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={!form.title.trim()}
          className="w-full h-12 rounded-[10px] font-mono text-sm font-semibold uppercase tracking-wider text-white mt-1 active:scale-95 transition-all disabled:opacity-40"
          style={{ background: '#C03030' }}
        >
          {initial ? 'Update Task' : 'Create Task'}
        </button>

        {initial && onDelete && (
          <button
            type="button"
            onClick={() => { onDelete(initial.id); onClose(); }}
            className="w-full h-10 font-mono text-xs text-accent/70 hover:text-accent transition-colors uppercase tracking-wider"
          >
            Delete Task
          </button>
        )}
      </div>
    </Modal>
  );
}
