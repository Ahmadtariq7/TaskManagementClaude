import React from 'react';
import { Chip } from '../ui/Chip';
import type { Task, Member, Brand } from '../../lib/storage';
import { isOverdue, isDueToday, formatRelativeDate, getStatusMeta, getPriorityMeta } from '../../lib/utils';

interface TaskRowProps {
  task: Task;
  members: Member[];
  brands: Brand[];
  onClick: () => void;
}

export function TaskRow({ task, members, brands, onClick }: TaskRowProps) {
  const assignee = members.find((m) => m.id === task.assigneeId);
  const brand = brands.find((b) => b.id === task.brandId);
  const priorityMeta = getPriorityMeta(task.priority);
  const statusMeta = getStatusMeta(task.status);
  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left border-b border-white/[0.06] active:bg-surface-2 transition-colors"
      style={{ borderLeft: `3px solid ${priorityMeta.color}` }}
    >
      <div className="px-4 py-3">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <p className="font-sans text-sm text-text leading-tight">{task.title}</p>
          <Chip label={statusMeta.label} color={statusMeta.color} size="xs" />
        </div>
        <div className="flex flex-wrap gap-1.5 items-center">
          {brand && <Chip label={brand.name} color={brand.color} dot size="xs" />}
          {assignee && (
            <span className="font-mono text-[10px] text-muted">{assignee.avatar} {assignee.name}</span>
          )}
          <div className="flex-1" />
          {task.deadline && (
            <span
              className="font-mono text-[10px]"
              style={{ color: overdue ? '#C03030' : dueToday ? '#D4943A' : '#555555' }}
            >
              {formatRelativeDate(task.deadline)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
