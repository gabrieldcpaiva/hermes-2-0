import React, { useMemo, useState } from 'react';
import { USE_CASES, USE_CASE_FILTERS } from '../data/useCases';
import { UseCaseRecord } from '../data/types';
import { CopyBlock } from './CopyBlock';
import { EvidenceBadge } from './EvidenceBadge';

interface UseCaseExplorerProps {
  globalQuery: string;
  selectedCaseId: string | null;
  onSelectCase: (id: string) => void;
  onSelectCitation: (sourceId: string) => void;
}

export const UseCaseExplorer: React.FC<UseCaseExplorerProps> = ({
  globalQuery,
  selectedCaseId,
  onSelectCase,
  onSelectCitation
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [effortFilter, setEffortFilter] = useState<string>('all');
  const [valueFilter, setValueFilter] = useState<string>('all');
  const [monetizableOnly, setMonetizableOnly] = useState<boolean>(false);

  const filteredCases = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return USE_CASES.filter((uc) => {
      const meta = USE_CASE_FILTERS[uc.id];
      if (difficultyFilter !== 'all' && meta.difficulty !== difficultyFilter) return false;
      if (effortFilter !== 'all' && meta.setupEffort !== effortFilter) return false;
      if (valueFilter !== 'all' && meta.businessValue !== valueFilter) return false;
      if (monetizableOnly && !meta.secondaryMonetizationEligible) return false;
      if (q) {
        const haystack = Object.values(uc).join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [difficultyFilter, effortFilter, valueFilter, monetizableOnly, globalQuery]);

  const activeCase: UseCaseRecord =
    USE_CASES.find((c) => c.id === selectedCaseId) ??
    filteredCases[0] ??
    USE_CASES[0];

  const activeMeta = USE_CASE_FILTERS[activeCase.id];

  const resetFilters = () => {
    setDifficultyFilter('all');
    setEffortFilter('all');
    setValueFilter('all');
    setMonetizableOnly(false);
  };

  return (
    <div className="section-stack">
      <div className="callout callout-info">
        <strong>Zero-Additional-Spend Guarantee Across All 10 Cases:</strong> Every use case below includes a
        complete <code>$0</code> workflow requiring <strong>no paid API, no payment card, and no local LLM</strong> on
        your 8 GB MacBook Air. Where Hermes Agent skills apply, they are clearly separated from manual/non-LLM steps.
      </div>

      <section className="card filter-panel" aria-label="Filter use cases">
        <div className="filter-grid">
          <label className="filter-field">
            <span>Difficulty</span>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
            >
              <option value="all">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
            </select>
          </label>

          <label className="filter-field">
            <span>Setup Effort</span>
            <select
              value={effortFilter}
              onChange={(e) => setEffortFilter(e.target.value)}
            >
              <option value="all">Any setup effort</option>
              <option value="Low (15–30 min)">Low (15–30 min)</option>
              <option value="Medium (30–60 min)">Medium (30–60 min)</option>
            </select>
          </label>

          <label className="filter-field">
            <span>Business Value</span>
            <select
              value={valueFilter}
              onChange={(e) => setValueFilter(e.target.value)}
            >
              <option value="all">All value types</option>
              <option value="High Client Demand">High Client Demand</option>
              <option value="Time & Quality Multiplier">Time &amp; Quality Multiplier</option>
              <option value="Personal Efficiency">Personal Efficiency</option>
            </select>
          </label>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={monetizableOnly}
              onChange={(e) => setMonetizableOnly(e.target.checked)}
            />
            <span>Ethical secondary service routes only (6 cases)</span>
          </label>
        </div>

        <div className="filter-summary-row">
          <span className="muted" aria-live="polite">
            Showing {filteredCases.length} of {USE_CASES.length} verified use cases
          </span>
          {(difficultyFilter !== 'all' ||
            effortFilter !== 'all' ||
            valueFilter !== 'all' ||
            monetizableOnly) && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Reset filters
            </button>
          )}
        </div>
      </section>

      {filteredCases.length === 0 ? (
        <div className="card empty-state" role="status">
          <h3>No matching use cases found</h3>
          <p>
            Try clearing your search query or resetting the difficulty, setup-effort, and business-value filters.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Show all 10 use cases
          </button>
        </div>
      ) : (
        <div className="cases-grid" role="list">
          {filteredCases.map((uc) => {
            const meta = USE_CASE_FILTERS[uc.id];
            const isSelected = activeCase.id === uc.id;
            return (
              <article
                key={uc.id}
                role="listitem"
                className={`card case-card ${isSelected ? 'case-card-selected' : ''}`}
              >
                <div className="case-card-top">
                  <span className="case-role-pill">{meta.roleCategory}</span>
                  <span className="case-time">{meta.estimatedTime}</span>
                </div>
                <h3>{uc.title}</h3>
                <p className="case-problem">{uc.problem}</p>
                <div className="case-tags">
                  <span className="tag">{meta.difficulty}</span>
                  <span className="tag">{meta.setupEffort}</span>
                  <span className="tag">{meta.businessValue}</span>
                  {meta.secondaryMonetizationEligible && (
                    <span className="tag tag-ethical">Ethical service option</span>
                  )}
                </div>
                <div className="case-card-footer">
                  <button
                    type="button"
                    className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectCase(uc.id)}
                  >
                    {isSelected ? 'Viewing 20-Field Blueprint' : 'Open 20-Field Blueprint'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section
        id="use-case-detail-panel"
        className="card case-detail-panel"
        aria-labelledby="active-case-heading"
      >
        <div className="card-header-row">
          <div>
            <span className="case-role-pill">{activeMeta.roleCategory}</span>
            <h3 id="active-case-heading">{activeCase.title}</h3>
            <p className="muted">
              Record ID: <code>{activeCase.id}</code> · {activeMeta.difficulty} · {activeMeta.setupEffort} ·{' '}
              {activeMeta.estimatedTime}
            </p>
          </div>
          <EvidenceBadge
            label={
              activeCase.hermes_status.startsWith('Portable workflow')
                ? 'Recommendation'
                : 'Verified'
            }
            citationIds={activeMeta.citationIds}
            onSelectCitation={onSelectCitation}
          />
        </div>

        <div className="callout callout-warn">
          <strong>Privacy, Licensing &amp; Cost Caveats:</strong>{' '}
          {activeCase.free_use_commercial_license_privacy_rights_and_cost_caveats}
        </div>

        <div className="blueprint-grid">
          <div className="blueprint-field">
            <h4>1. Who It Helps</h4>
            <p>{activeCase.who_it_helps}</p>
          </div>
          <div className="blueprint-field">
            <h4>2. Problem Solved</h4>
            <p>{activeCase.problem}</p>
          </div>
          <div className="blueprint-field">
            <h4>3. Realistic Deliverable</h4>
            <p>{activeCase.realistic_deliverable}</p>
          </div>
          <div className="blueprint-field">
            <h4>4. Qualified Business Value</h4>
            <p>{activeCase.qualified_business_value}</p>
          </div>
          <div className="blueprint-field blueprint-full">
            <h4>5. Ethical Monetization Route (Zero Income Promises)</h4>
            <p>{activeCase.monetization_route}</p>
          </div>
          <div className="blueprint-field blueprint-full blueprint-highlight">
            <h4>6. Complete Zero-Additional-Spend Workflow ($0 Baseline)</h4>
            <p>{activeCase.zero_additional_spend_workflow}</p>
          </div>
          <div className="blueprint-field">
            <h4>7. Named Tools &amp; Prerequisites</h4>
            <p>{activeCase.named_tools_and_prerequisites}</p>
          </div>
          <div className="blueprint-field">
            <h4>8. Hardware &amp; Setup Effort (8 GB MacBook Air)</h4>
            <p>{activeCase.hardware_and_setup_effort}</p>
          </div>
          <div className="blueprint-field">
            <h4>9. Hermes Integration Status</h4>
            <p>{activeCase.hermes_status}</p>
          </div>
          <div className="blueprint-field">
            <h4>10. Limitations</h4>
            <p>{activeCase.limitations}</p>
          </div>
          <div className="blueprint-field blueprint-full">
            <h4>11. Numbered Workflow</h4>
            <p className="workflow-line">{activeCase.numbered_workflow_or_diagram}</p>
          </div>
          <div className="blueprint-field">
            <h4>12. Human Approval Gates</h4>
            <p>{activeCase.human_approval_gates}</p>
          </div>
          <div className="blueprint-field">
            <h4>13. Quality Control Checklist</h4>
            <p>{activeCase.quality_control_checklist}</p>
          </div>
          <div className="blueprint-field">
            <h4>14. Recovery Steps</h4>
            <p>{activeCase.recovery_steps}</p>
          </div>
          <div className="blueprint-field">
            <h4>15. Free Sample Project (Practice First)</h4>
            <p>{activeCase.free_sample_project}</p>
          </div>
          <div className="blueprint-field blueprint-full">
            <h4>16. Local Pricing Research Method (Zero Paid Tools)</h4>
            <p>{activeCase.local_pricing_research_method}</p>
          </div>
        </div>

        <CopyBlock
          label="Copy-Ready Starter Prompt"
          languageHint="Portable / Text Prompt"
          text={activeCase.copy_ready_starter_prompt}
        />
      </section>
    </div>
  );
};
