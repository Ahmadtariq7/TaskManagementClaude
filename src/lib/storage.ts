import { STORAGE_KEYS } from './constants';

export interface Member {
  id: string;
  name: string;
  role: string;
  avatar: string;
  active: boolean;
  createdAt: string;
}

export interface Brand {
  id: string;
  name: string;
  color: string;
  active: boolean;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  brandId: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  deadline: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  archived: boolean;
  activityLog: Array<{ action: string; timestamp: string }>;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export const storage = {
  getMembers: (): Member[] => load(STORAGE_KEYS.members, []),
  setMembers: (v: Member[]) => save(STORAGE_KEYS.members, v),
  getBrands: (): Brand[] => load(STORAGE_KEYS.brands, []),
  setBrands: (v: Brand[]) => save(STORAGE_KEYS.brands, v),
  getTasks: (): Task[] => load(STORAGE_KEYS.tasks, []),
  setTasks: (v: Task[]) => save(STORAGE_KEYS.tasks, v),
};
