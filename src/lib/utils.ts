import { PRIORITIES, STATUSES, type Priority, type Status } from './constants';
import type { Task } from './storage';

export function generateId(): string {
  return crypto.randomUUID();
}

export function isoNow(): string {
  return new Date().toISOString();
}

export function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export function isOverdue(task: Task): boolean {
  if (!task.deadline || task.status === 'done') return false;
  return task.deadline < todayISO();
}

export function isDueToday(task: Task): boolean {
  if (!task.deadline || task.status === 'done') return false;
  return task.deadline === todayISO();
}

export function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDateTime(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function formatRelativeDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff < 0) return `${Math.abs(diff)}d ago`;
  return `In ${diff}d`;
}

export function getStatusMeta(status: Status) {
  return STATUSES.find((s) => s.value === status) ?? STATUSES[0];
}

export function getPriorityMeta(priority: Priority) {
  return PRIORITIES.find((p) => p.value === priority) ?? PRIORITIES[2];
}

export function getWorkloadColor(count: number, max = 8): string {
  const pct = count / max;
  if (pct > 0.75) return '#C03030';
  if (pct > 0.45) return '#D4943A';
  return '#3DA66E';
}

export function getDoneIn7Days(tasks: Task[]): number {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7);
  return tasks.filter(
    (t) => t.status === 'done' && t.completedAt && new Date(t.completedAt) >= cutoff
  ).length;
}

export function sortTasks(tasks: Task[], by: 'date' | 'priority' | 'newest'): Task[] {
  const priorityOrder: Record<string, number> = { urgent: 0, high: 1, medium: 2, low: 3 };
  return [...tasks].sort((a, b) => {
    if (by === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority];
    if (by === 'newest') return b.createdAt.localeCompare(a.createdAt);
    // date: tasks with deadlines first, then by deadline asc
    if (a.deadline && b.deadline) return a.deadline.localeCompare(b.deadline);
    if (a.deadline) return -1;
    if (b.deadline) return 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}
