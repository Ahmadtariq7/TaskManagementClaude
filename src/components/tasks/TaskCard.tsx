import React from 'react';
import { Chip } from '../ui/Chip';
import type { Task, Member, Brand } from '../../lib/storage';
import { isOverdue, isDueToday, formatRelativeDate, getStatusMeta, getPriorityMeta } from '../../lib/utils';

interface TaskCardProps {
  task: Task;
  members: Member[];
  brands: Brand[];
  onClick: () => void;
  compact?: boolean;
}

export function TaskCard({ task, members, brands, onClick, compact }: TaskCardProps) {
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
      className="w-full text-left rounded-card border border-white/[0.06] active:scale-[0.98] transition-transform"
      style={{
        background: '#141414',
        borderLeft: `3px solid ${priorityMeta.color}`,
      }}
    >
      <div className={`px-3 ${compact ? 'py-2.5' : 'py-3'}`}>
        <p className="font-sans text-sm text-text font-medium leading-tight mb-2">{task.title}</p>

        <div className="flex flex-wrap gap-1.5 items-center">
          {brand && (
            <Chip label={brand.name} color={brand.color} dot size="xs" />
          )}
          {assignee && (
            <span className="font-mono text-[10px] text-muted">{assignee.avatar} {assignee.name}</span>
          )}
          <div className="flex-1" />
          <Chip
            label={statusMeta.label}
            color={statusMeta.color}
            size="xs"
          />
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
