import React from 'react';
import { TaskCard } from './TaskCard';
import type { Task, Member, Brand } from '../../lib/storage';
import { STATUSES } from '../../lib/constants';

interface KanbanBoardProps {
  tasks: Task[];
  members: Member[];
  brands: Brand[];
  onTaskClick: (task: Task) => void;
}

export function KanbanBoard({ tasks, members, brands, onTaskClick }: KanbanBoardProps) {
  return (
    <div
      className="flex gap-3 overflow-x-auto pb-4"
      style={{ minHeight: 'calc(100vh - 200px)', paddingLeft: 16, paddingRight: 16 }}
    >
      {STATUSES.map((status) => {
        const col = tasks.filter((t) => t.status === status.value);
        return (
          <div
            key={status.value}
            className="flex-none flex flex-col gap-2"
            style={{ width: 220, minWidth: 220 }}
          >
            {/* Column header */}
            <div className="flex items-center gap-2 py-1">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: status.color }}
              />
              <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: status.color }}>
                {status.label}
              </span>
              <span
                className="ml-auto font-mono text-[10px] text-dim rounded-full px-1.5 py-0.5"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                {col.length}
              </span>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2">
              {col.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  members={members}
                  brands={brands}
                  onClick={() => onTaskClick(task)}
                  compact
                />
              ))}
              {col.length === 0 && (
                <div
                  className="rounded-card border border-dashed border-white/10 py-6 flex items-center justify-center"
                >
                  <span className="font-mono text-[10px] text-dim uppercase tracking-wider">Empty</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
