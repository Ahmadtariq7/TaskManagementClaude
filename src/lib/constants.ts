export const ROLES = [
  'Creative Strategist',
  'Designer',
  'Executive',
  'Media Buyer',
  'Copywriter',
  'Account Manager',
  'Other',
] as const;

export type Role = typeof ROLES[number];

export const AVATARS = [
  '🧑', '👤', '🧑‍💻', '👩‍💻', '🧑‍🎨', '👩‍🎨', '🧑‍📊', '🧑‍💼',
  '👩‍💼', '🧑‍🚀', '🦊', '🐺', '🦁', '🐯', '🦋', '🌟', '⚡', '🔥', '💎', '🎯',
];

export const BRAND_COLORS = [
  { name: 'Red',    hex: '#C03030' },
  { name: 'Orange', hex: '#C4621D' },
  { name: 'Amber',  hex: '#B8860B' },
  { name: 'Yellow', hex: '#A89020' },
  { name: 'Teal',   hex: '#2A8A7A' },
  { name: 'Green',  hex: '#2E7D52' },
  { name: 'Blue',   hex: '#2A5FA8' },
  { name: 'Indigo', hex: '#4A3FA8' },
  { name: 'Purple', hex: '#7A3FA8' },
  { name: 'Pink',   hex: '#A83F6A' },
] as const;

export const STATUSES = [
  { value: 'todo',        label: 'To Do',      color: '#888888' },
  { value: 'in_progress', label: 'In Progress', color: '#D4943A' },
  { value: 'review',      label: 'Review',     color: '#4A8FD4' },
  { value: 'done',        label: 'Done',       color: '#3DA66E' },
] as const;

export type Status = 'todo' | 'in_progress' | 'review' | 'done';

export const PRIORITIES = [
  { value: 'urgent', label: 'Urgent', color: '#C03030' },
  { value: 'high',   label: 'High',   color: '#D4943A' },
  { value: 'medium', label: 'Medium', color: '#4A8FD4' },
  { value: 'low',    label: 'Low',    color: '#888888' },
] as const;

export type Priority = 'urgent' | 'high' | 'medium' | 'low';

export const WORKLOAD_MAX = 8;

export const STORAGE_KEYS = {
  members: 'adhype_members',
  brands: 'adhype_brands',
  tasks: 'adhype_tasks',
} as const;
