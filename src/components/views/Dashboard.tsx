import React from 'react';
import { StatCard } from '../ui/StatCard';
import { TaskCard } from '../tasks/TaskCard';
import { WorkloadBar } from '../ui/WorkloadBar';
import { EmptyState } from '../ui/EmptyState';
import type { Task, Member, Brand } from '../../lib/storage';
import { isOverdue, isDueToday, getDoneIn7Days, formatDate } from '../../lib/utils';

interface DashboardProps {
  tasks: Task[];
  members: Member[];
  brands: Brand[];
  onTaskClick: (task: Task) => void;
  onBrandClick: (brandId: string) => void;
  onNewTask: () => void;
}

export function Dashboard({ tasks, members, brands, onTaskClick, onBrandClick, onNewTask }: DashboardProps) {
  const nonArchived = tasks.filter((t) => !t.archived);
  const overdueTasks = nonArchived.filter(isOverdue);
  const dueTodayTasks = nonArchived.filter(isDueToday);
  const activeTasks = nonArchived.filter((t) => t.status !== 'done');
  const done7d = getDoneIn7Days(nonArchived);
  const inProgressTasks = nonArchived.filter((t) => t.status === 'in_progress').slice(0, 5);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  const activeMembers = members.filter((m) => m.active);
  const activeBrands = brands.filter((b) => b.active);

  function getMemberActiveTaskCount(memberId: string) {
    return nonArchived.filter((t) => t.assigneeId === memberId && t.status !== 'done').length;
  }

  function getBrandActiveTaskCount(brandId: string) {
    return nonArchived.filter((t) => t.brandId === brandId && t.status !== 'done').length;
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="px-4 pt-5 pb-4 border-b border-white/[0.06]">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-xl font-semibold" style={{ color: '#C03030' }}>ADHYPE</span>
          <span className="font-mono text-sm text-muted">Command Center</span>
        </div>
        <p className="font-mono text-[11px] text-dim mt-0.5 uppercase tracking-wider">{today}</p>
      </div>

      {/* Stats */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-4 gap-2">
          <StatCard label="Overdue" value={overdueTasks.length} color="#C03030" pulse />
          <StatCard label="Due Today" value={dueTodayTasks.length} color="#D4943A" />
          <StatCard label="Active" value={activeTasks.length} color="#4A8FD4" />
          <StatCard label="Done 7d" value={done7d} color="#3DA66E" />
        </div>
      </div>

      {/* Overdue */}
      {overdueTasks.length > 0 && (
        <section className="px-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full animate-pulseDot" style={{ background: '#C03030' }} />
            <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: '#C03030' }}>
              Overdue ({overdueTasks.length})
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {overdueTasks.slice(0, 5).map((task) => (
              <TaskCard key={task.id} task={task} members={members} brands={brands} onClick={() => onTaskClick(task)} />
            ))}
          </div>
        </section>
      )}

      {/* Due Today */}
      {dueTodayTasks.length > 0 && (
        <section className="px-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: '#D4943A' }}>
              Due Today ({dueTodayTasks.length})
            </span>
          </div>
          <div className="flex flex-col gap-2">
            {dueTodayTasks.slice(0, 5).map((task) => (
              <TaskCard key={task.id} task={task} members={members} brands={brands} onClick={() => onTaskClick(task)} />
            ))}
          </div>
        </section>
      )}

      {/* Team Workload */}
      {activeMembers.length > 0 && (
        <section className="px-4 mb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">Team Workload</p>
          <div
            className="rounded-card border border-white/[0.06] overflow-hidden"
            style={{ background: '#141414' }}
          >
            {activeMembers.map((member, i) => {
              const count = getMemberActiveTaskCount(member.id);
              return (
                <div
                  key={member.id}
                  className={`flex items-center gap-3 px-4 py-3 ${i < activeMembers.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
                >
                  <span className="text-xl">{member.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs text-text truncate">{member.name}</p>
                    <WorkloadBar count={count} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Brands */}
      {activeBrands.length > 0 && (
        <section className="px-4 mb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">Brands</p>
          <div className="flex flex-wrap gap-2">
            {activeBrands.map((brand) => {
              const count = getBrandActiveTaskCount(brand.id);
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onBrandClick(brand.id)}
                  className="flex items-center gap-1.5 font-mono text-xs h-7 px-3 rounded-[6px] active:scale-95 transition-all"
                  style={{
                    background: `${brand.color}18`,
                    color: brand.color,
                    border: `1px solid ${brand.color}33`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: brand.color }} />
                  {brand.name}
                  <span className="font-mono text-[10px] opacity-70 ml-0.5">{count}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* In Progress */}
      {inProgressTasks.length > 0 && (
        <section className="px-4 mb-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">In Progress</p>
          <div className="flex flex-col gap-2">
            {inProgressTasks.map((task) => (
              <TaskCard key={task.id} task={task} members={members} brands={brands} onClick={() => onTaskClick(task)} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {nonArchived.length === 0 && (
        <EmptyState
          icon="⚡"
          title="Command Center Ready"
          subtitle="Create your first task to get started"
          action={{ label: '+ New Task', onClick: onNewTask }}
        />
      )}

      {/* Bottom padding for nav */}
      <div style={{ height: 'calc(80px + env(safe-area-inset-bottom))' }} />
    </div>
  );
}
