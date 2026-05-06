import React, { useState, useMemo } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { TaskRow } from '../tasks/TaskRow';
import { KanbanBoard } from '../tasks/KanbanBoard';
import { EmptyState } from '../ui/EmptyState';
import type { Task, Member, Brand } from '../../lib/storage';
import { sortTasks } from '../../lib/utils';

type StatusFilter = 'active' | 'all' | 'todo' | 'in_progress' | 'review' | 'done';
type SortBy = 'date' | 'priority' | 'newest';

interface TasksViewProps {
  tasks: Task[];
  members: Member[];
  brands: Brand[];
  onTaskClick: (task: Task) => void;
  onNewTask: () => void;
  initialBrandFilter?: string;
}

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'active', label: 'Active' },
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'done', label: 'Done' },
];

export function TasksView({ tasks, members, brands, onTaskClick, onNewTask, initialBrandFilter }: TasksViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [brandFilter, setBrandFilter] = useState<string>(initialBrandFilter ?? '');
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [sortBy, setSortBy] = useState<SortBy>('date');

  const filtered = useMemo(() => {
    let out = tasks.filter((t) => !t.archived);
    if (statusFilter === 'active') out = out.filter((t) => t.status !== 'done');
    else if (statusFilter !== 'all') out = out.filter((t) => t.status === statusFilter);
    if (brandFilter) out = out.filter((t) => t.brandId === brandFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      out = out.filter((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    return sortTasks(out, sortBy);
  }, [tasks, statusFilter, brandFilter, search, sortBy]);

  const activeBrands = brands.filter((b) => b.active);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Tasks"
        action={
          <button
            type="button"
            onClick={onNewTask}
            className="font-mono text-xs font-semibold uppercase tracking-wider text-white px-3 h-8 rounded-[8px] active:scale-95 transition-all"
            style={{ background: '#C03030' }}
          >
            + New
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto">
        {/* Search */}
        <div className="px-4 pt-3 pb-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full bg-surface-2 border border-white/10 rounded-[8px] px-3 h-10 font-sans text-sm text-text placeholder:text-dim focus:outline-none focus:border-accent transition-colors"
            style={{ background: '#1A1A1A' }}
          />
        </div>

        {/* Status filters */}
        <div className="flex gap-1.5 px-4 pb-2 overflow-x-auto scrollbar-hide">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setStatusFilter(f.value)}
              className="shrink-0 font-mono text-[11px] uppercase tracking-wider h-7 px-2.5 rounded-[6px] transition-all"
              style={{
                background: statusFilter === f.value ? 'rgba(192,48,48,0.2)' : 'rgba(255,255,255,0.04)',
                color: statusFilter === f.value ? '#C03030' : '#888888',
                border: statusFilter === f.value ? '1px solid rgba(192,48,48,0.3)' : '1px solid transparent',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Brand filters */}
        {activeBrands.length > 0 && (
          <div className="flex gap-1.5 px-4 pb-2 overflow-x-auto scrollbar-hide">
            <button
              type="button"
              onClick={() => setBrandFilter('')}
              className="shrink-0 font-mono text-[11px] uppercase tracking-wider h-7 px-2.5 rounded-[6px] transition-all"
              style={{
                background: !brandFilter ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
                color: !brandFilter ? '#E8E8E8' : '#888888',
              }}
            >
              All Brands
            </button>
            {activeBrands.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrandFilter(b.id)}
                className="shrink-0 flex items-center gap-1 font-mono text-[11px] h-7 px-2.5 rounded-[6px] transition-all"
                style={{
                  background: brandFilter === b.id ? `${b.color}22` : 'rgba(255,255,255,0.04)',
                  color: brandFilter === b.id ? b.color : '#888888',
                  border: brandFilter === b.id ? `1px solid ${b.color}44` : '1px solid transparent',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: b.color }} />
                {b.name}
              </button>
            ))}
          </div>
        )}

        {/* View toggle + sort */}
        <div className="flex items-center justify-between px-4 pb-3">
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setView('list')}
              className="w-8 h-8 flex items-center justify-center rounded-[6px] transition-colors"
              style={{ background: view === 'list' ? 'rgba(255,255,255,0.1)' : 'transparent', color: view === 'list' ? '#E8E8E8' : '#555' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setView('kanban')}
              className="w-8 h-8 flex items-center justify-center rounded-[6px] transition-colors"
              style={{ background: view === 'kanban' ? 'rgba(255,255,255,0.1)' : 'transparent', color: view === 'kanban' ? '#E8E8E8' : '#555' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="6" y="2" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="11" y="2" width="4" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
          </div>

          <div className="flex gap-1 items-center">
            <span className="font-mono text-[10px] text-dim mr-1">{filtered.length}</span>
            {(['date', 'priority', 'newest'] as SortBy[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSortBy(s)}
                className="font-mono text-[10px] uppercase h-7 px-2 rounded-[6px] transition-colors"
                style={{
                  color: sortBy === s ? '#E8E8E8' : '#555',
                  background: sortBy === s ? 'rgba(255,255,255,0.08)' : 'transparent',
                }}
              >
                {s === 'newest' ? 'New' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {filtered.length === 0 ? (
          <EmptyState
            icon="✓"
            title="No tasks"
            subtitle={search ? 'Try a different search' : 'Create a task to get started'}
            action={{ label: '+ New Task', onClick: onNewTask }}
          />
        ) : view === 'list' ? (
          <div className="border-t border-white/[0.06]">
            {filtered.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                members={members}
                brands={brands}
                onClick={() => onTaskClick(task)}
              />
            ))}
          </div>
        ) : (
          <KanbanBoard
            tasks={filtered}
            members={members}
            brands={brands}
            onTaskClick={onTaskClick}
          />
        )}
      </div>
    </div>
  );
}
