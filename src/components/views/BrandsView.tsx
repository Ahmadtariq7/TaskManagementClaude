import React from 'react';
import { PageHeader } from '../layout/PageHeader';
import { EmptyState } from '../ui/EmptyState';
import type { Brand, Task } from '../../lib/storage';
import { isOverdue } from '../../lib/utils';

interface BrandsViewProps {
  brands: Brand[];
  tasks: Task[];
  onBrandClick: (brand: Brand) => void;
  onAddBrand: () => void;
}

export function BrandsView({ brands, tasks, onBrandClick, onAddBrand }: BrandsViewProps) {
  function getActiveTasks(brandId: string) {
    return tasks.filter((t) => t.brandId === brandId && t.status !== 'done' && !t.archived);
  }
  function getTotalTasks(brandId: string) {
    return tasks.filter((t) => t.brandId === brandId && !t.archived);
  }
  function getOverdueTasks(brandId: string) {
    return tasks.filter((t) => t.brandId === brandId && isOverdue(t) && !t.archived);
  }

  const active = brands.filter((b) => b.active);
  const inactive = brands.filter((b) => !b.active);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Brands"
        action={
          <button
            type="button"
            onClick={onAddBrand}
            className="font-mono text-xs font-semibold uppercase tracking-wider text-white px-3 h-8 rounded-[8px] active:scale-95 transition-all"
            style={{ background: '#C03030' }}
          >
            + Add
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {brands.length === 0 ? (
          <EmptyState
            icon="🏷️"
            title="No brands"
            subtitle="Add a brand or client"
            action={{ label: '+ Add Brand', onClick: onAddBrand }}
          />
        ) : (
          <div className="flex flex-col gap-3">
            {[...active, ...inactive].map((brand) => {
              const activeTasks = getActiveTasks(brand.id);
              const totalTasks = getTotalTasks(brand.id);
              const overdueTasks = getOverdueTasks(brand.id);

              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onBrandClick(brand)}
                  className="w-full text-left rounded-card border border-white/[0.06] px-4 py-3 active:scale-[0.99] transition-transform"
                  style={{ background: '#141414', opacity: brand.active ? 1 : 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="w-4 h-4 rounded-full shrink-0"
                      style={{ background: brand.color }}
                    />
                    <p className="font-mono text-sm font-semibold text-text flex-1">{brand.name}</p>
                    {!brand.active && (
                      <span className="font-mono text-[10px] text-dim uppercase tracking-wider">Inactive</span>
                    )}
                    {overdueTasks.length > 0 && (
                      <span
                        className="font-mono text-[10px] px-1.5 py-0.5 rounded-[4px]"
                        style={{ background: 'rgba(192,48,48,0.2)', color: '#C03030' }}
                      >
                        {overdueTasks.length} overdue
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div
                      className="rounded-[8px] p-2 text-center"
                      style={{ background: `${brand.color}18` }}
                    >
                      <p className="font-mono text-lg font-semibold" style={{ color: brand.color }}>{activeTasks.length}</p>
                      <p className="font-mono text-[10px] text-muted uppercase tracking-wider">Active</p>
                    </div>
                    <div
                      className="rounded-[8px] p-2 text-center"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      <p className="font-mono text-lg font-semibold text-muted">{totalTasks.length}</p>
                      <p className="font-mono text-[10px] text-dim uppercase tracking-wider">Total</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
