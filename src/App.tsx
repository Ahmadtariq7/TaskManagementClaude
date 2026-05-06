import React, { useState, useCallback } from 'react';
import { BottomNav, type Tab } from './components/layout/BottomNav';
import { Dashboard } from './components/views/Dashboard';
import { TasksView } from './components/views/TasksView';
import { TeamView } from './components/views/TeamView';
import { BrandsView } from './components/views/BrandsView';
import { TaskForm } from './components/forms/TaskForm';
import { MemberForm } from './components/forms/MemberForm';
import { BrandForm } from './components/forms/BrandForm';
import { Toast, type ToastMessage } from './components/ui/Toast';
import { usePersistedState } from './hooks/usePersistedState';
import { STORAGE_KEYS } from './lib/constants';
import { generateId } from './lib/utils';
import type { Task, Member, Brand } from './lib/storage';

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [members, setMembers] = usePersistedState<Member[]>(STORAGE_KEYS.members, []);
  const [brands, setBrands] = usePersistedState<Brand[]>(STORAGE_KEYS.brands, []);
  const [tasks, setTasks] = usePersistedState<Task[]>(STORAGE_KEYS.tasks, []);

  // Modals
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [memberFormOpen, setMemberFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [brandFormOpen, setBrandFormOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  // Tasks filter state when navigating from dashboard brand click
  const [brandFilterForTasks, setBrandFilterForTasks] = useState<string | undefined>(undefined);

  // Toast
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const showToast = useCallback((text: string) => {
    setToast({ id: generateId(), text });
  }, []);

  // Task operations
  function handleSaveTask(task: Task) {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t.id === task.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = task;
        return next;
      }
      return [...prev, task];
    });
    showToast(editingTask ? 'Task updated' : 'Task created');
    setEditingTask(null);
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast('Task deleted');
    setEditingTask(null);
  }

  function openNewTask() {
    setEditingTask(null);
    setTaskFormOpen(true);
  }

  function openEditTask(task: Task) {
    setEditingTask(task);
    setTaskFormOpen(true);
  }

  // Member operations
  function handleSaveMember(member: Member) {
    setMembers((prev) => {
      const idx = prev.findIndex((m) => m.id === member.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = member;
        return next;
      }
      return [...prev, member];
    });
    showToast(editingMember ? 'Member updated' : 'Member added');
    setEditingMember(null);
  }

  function handleDeleteMember(id: string) {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    showToast('Member deleted');
    setEditingMember(null);
  }

  function openNewMember() {
    setEditingMember(null);
    setMemberFormOpen(true);
  }

  function openEditMember(member: Member) {
    setEditingMember(member);
    setMemberFormOpen(true);
  }

  // Brand operations
  function handleSaveBrand(brand: Brand) {
    setBrands((prev) => {
      const idx = prev.findIndex((b) => b.id === brand.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = brand;
        return next;
      }
      return [...prev, brand];
    });
    showToast(editingBrand ? 'Brand updated' : 'Brand added');
    setEditingBrand(null);
  }

  function handleDeleteBrand(id: string) {
    setBrands((prev) => prev.filter((b) => b.id !== id));
    showToast('Brand deleted');
    setEditingBrand(null);
  }

  function openNewBrand() {
    setEditingBrand(null);
    setBrandFormOpen(true);
  }

  function openEditBrand(brand: Brand) {
    setEditingBrand(brand);
    setBrandFormOpen(true);
  }

  // FAB: context-sensitive based on tab
  function handleFab() {
    if (tab === 'team') return openNewMember();
    if (tab === 'brands') return openNewBrand();
    openNewTask();
  }

  // Brand click from dashboard → navigate to tasks with filter
  function handleDashboardBrandClick(brandId: string) {
    setBrandFilterForTasks(brandId);
    setTab('tasks');
  }

  return (
    <div className="flex flex-col h-full bg-bg font-sans" style={{ minHeight: '100dvh' }}>
      {/* Views */}
      <div
        className="flex-1 overflow-hidden"
        style={{ paddingBottom: 'calc(60px + env(safe-area-inset-bottom))' }}
      >
        {tab === 'dashboard' && (
          <Dashboard
            tasks={tasks}
            members={members}
            brands={brands}
            onTaskClick={openEditTask}
            onBrandClick={handleDashboardBrandClick}
            onNewTask={openNewTask}
          />
        )}
        {tab === 'tasks' && (
          <TasksView
            key={brandFilterForTasks}
            tasks={tasks}
            members={members}
            brands={brands}
            onTaskClick={openEditTask}
            onNewTask={openNewTask}
            initialBrandFilter={brandFilterForTasks}
          />
        )}
        {tab === 'team' && (
          <TeamView
            members={members}
            tasks={tasks}
            onMemberClick={openEditMember}
            onAddMember={openNewMember}
          />
        )}
        {tab === 'brands' && (
          <BrandsView
            brands={brands}
            tasks={tasks}
            onBrandClick={openEditBrand}
            onAddBrand={openNewBrand}
          />
        )}
      </div>

      {/* Bottom Nav */}
      <BottomNav
        active={tab}
        onChange={(t) => {
          setTab(t);
          if (t !== 'tasks') setBrandFilterForTasks(undefined);
        }}
        onFab={handleFab}
      />

      {/* Forms */}
      <TaskForm
        open={taskFormOpen}
        onClose={() => { setTaskFormOpen(false); setEditingTask(null); }}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
        initial={editingTask}
        members={members}
        brands={brands}
      />
      <MemberForm
        open={memberFormOpen}
        onClose={() => { setMemberFormOpen(false); setEditingMember(null); }}
        onSave={handleSaveMember}
        onDelete={handleDeleteMember}
        initial={editingMember}
      />
      <BrandForm
        open={brandFormOpen}
        onClose={() => { setBrandFormOpen(false); setEditingBrand(null); }}
        onSave={handleSaveBrand}
        onDelete={handleDeleteBrand}
        initial={editingBrand}
      />

      {/* Toast */}
      <Toast message={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
