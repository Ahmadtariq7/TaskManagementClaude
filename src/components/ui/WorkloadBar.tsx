import React from 'react';
import { getWorkloadColor } from '../../lib/utils';
import { WORKLOAD_MAX } from '../../lib/constants';

interface WorkloadBarProps {
  count: number;
  max?: number;
}

export function WorkloadBar({ count, max = WORKLOAD_MAX }: WorkloadBarProps) {
  const pct = Math.min(count / max, 1) * 100;
  const color = getWorkloadColor(count, max);
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono text-[10px] text-muted">{count} tasks</span>
        <span className="font-mono text-[10px] text-dim">{max} max</span>
      </div>
      <div className="w-full h-1 rounded-full" style={{ background: '#2A2A2A' }}>
        <div
          className="h-1 rounded-full transition-all"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}
