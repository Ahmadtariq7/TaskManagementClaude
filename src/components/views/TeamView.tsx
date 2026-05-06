import React, { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { WorkloadBar } from '../ui/WorkloadBar';
import { EmptyState } from '../ui/EmptyState';
import type { Member, Task } from '../../lib/storage';
import { isOverdue } from '../../lib/utils';

interface TeamViewProps {
  members: Member[];
  tasks: Task[];
  onMemberClick: (member: Member) => void;
  onAddMember: () => void;
}

export function TeamView({ members, tasks, onMemberClick, onAddMember }: TeamViewProps) {
  const [showInactive, setShowInactive] = useState(false);

  const active = members.filter((m) => m.active);
  const inactive = members.filter((m) => !m.active);

  function getMemberTasks(memberId: string) {
    return tasks.filter((t) => t.assigneeId === memberId && !t.archived);
  }
  function getActiveTasks(memberId: string) {
    return getMemberTasks(memberId).filter((t) => t.status !== 'done');
  }
  function getDoneTasks(memberId: string) {
    return getMemberTasks(memberId).filter((t) => t.status === 'done');
  }
  function getOverdueTasks(memberId: string) {
    return getMemberTasks(memberId).filter(isOverdue);
  }

  function MemberCard({ member }: { member: Member }) {
    const activeTasks = getActiveTasks(member.id);
    const doneTasks = getDoneTasks(member.id);
    const overdueTasks = getOverdueTasks(member.id);
    return (
      <button
        type="button"
        onClick={() => onMemberClick(member)}
        className="w-full text-left rounded-card border border-white/[0.06] px-4 py-3 active:scale-[0.99] transition-transform"
        style={{ background: '#141414', opacity: member.active ? 1 : 0.5 }}
      >
        <div className="flex items-start gap-3 mb-3">
          <span className="text-3xl leading-none">{member.avatar}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-mono text-sm font-semibold text-text">{member.name}</p>
              {overdueTasks.length > 0 && (
                <span
                  className="font-mono text-[10px] px-1.5 py-0.5 rounded-[4px]"
                  style={{ background: 'rgba(192,48,48,0.2)', color: '#C03030' }}
                >
                  {overdueTasks.length} overdue
                </span>
              )}
            </div>
            <p className="font-sans text-xs text-muted mt-0.5">{member.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div
            className="rounded-[8px] p-2 text-center"
            style={{ background: 'rgba(74,143,212,0.1)' }}
          >
            <p className="font-mono text-lg font-semibold" style={{ color: '#4A8FD4' }}>{activeTasks.length}</p>
            <p className="font-mono text-[10px] text-muted uppercase tracking-wider">Active</p>
          </div>
          <div
            className="rounded-[8px] p-2 text-center"
            style={{ background: 'rgba(61,166,110,0.1)' }}
          >
            <p className="font-mono text-lg font-semibold" style={{ color: '#3DA66E' }}>{doneTasks.length}</p>
            <p className="font-mono text-[10px] text-muted uppercase tracking-wider">Done</p>
          </div>
        </div>

        <WorkloadBar count={activeTasks.length} />
      </button>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Team"
        action={
          <button
            type="button"
            onClick={onAddMember}
            className="font-mono text-xs font-semibold uppercase tracking-wider text-white px-3 h-8 rounded-[8px] active:scale-95 transition-all"
            style={{ background: '#C03030' }}
          >
            + Add
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {active.length === 0 && inactive.length === 0 ? (
          <EmptyState
            icon="👤"
            title="No team members"
            subtitle="Add your first team member"
            action={{ label: '+ Add Member', onClick: onAddMember }}
          />
        ) : (
          <div className="flex flex-col gap-3">
            {active.map((m) => <MemberCard key={m.id} member={m} />)}

            {inactive.length > 0 && (
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => setShowInactive((v) => !v)}
                  className="flex items-center gap-2 w-full py-2"
                >
                  <span className="font-mono text-[11px] text-dim uppercase tracking-wider">
                    Inactive ({inactive.length})
                  </span>
                  <svg
                    width="12" height="12" viewBox="0 0 12 12" fill="none"
                    className="transition-transform"
                    style={{ transform: showInactive ? 'rotate(180deg)' : 'rotate(0deg)', color: '#555' }}
                  >
                    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
                {showInactive && (
                  <div className="flex flex-col gap-3 mt-2">
                    {inactive.map((m) => <MemberCard key={m.id} member={m} />)}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
