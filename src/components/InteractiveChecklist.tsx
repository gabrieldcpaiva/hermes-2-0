import React from 'react';
import { InteractiveChecklistGroup } from '../data/types';

interface InteractiveChecklistProps {
  group: InteractiveChecklistGroup;
  checkedIds: Record<string, boolean>;
  onToggle: (itemId: string) => void;
  onResetGroup: (groupId: string, itemIds: string[]) => void;
}

export const InteractiveChecklist: React.FC<InteractiveChecklistProps> = ({
  group,
  checkedIds,
  onToggle,
  onResetGroup
}) => {
  const total = group.items.length;
  const completed = group.items.filter((i) => checkedIds[i.id]).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="card checklist-card" aria-labelledby={`chk-title-${group.id}`}>
      <div className="card-header-row">
        <div>
          <h3 id={`chk-title-${group.id}`}>{group.title}</h3>
          <p className="muted">{group.description}</p>
        </div>
        <div className="checklist-progress-meta">
          <span className="progress-pill" aria-live="polite">
            {completed} / {total} ({pct}%)
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() =>
              onResetGroup(
                group.id,
                group.items.map((i) => i.id)
              )
            }
          >
            Reset
          </button>
        </div>
      </div>

      <div className="progress-bar-track" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>

      <ul className="checklist-list">
        {group.items.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <li key={item.id} className={`checklist-item ${item.critical ? 'checklist-critical' : ''}`}>
              <label className="checklist-label">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(item.id)}
                />
                <span>
                  <strong>{item.label}</strong>
                  {item.critical && <span className="tag-critical">Critical</span>}
                  <span className="checklist-detail">{item.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
