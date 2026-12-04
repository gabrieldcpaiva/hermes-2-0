import React from 'react';
import { SOURCE_MAP } from '../data/citations';
import { EvidenceLabel } from '../data/types';

interface EvidenceBadgeProps {
  label: EvidenceLabel;
  citationIds?: string[];
  onSelectCitation?: (sourceId: string) => void;
}

const BADGE_CLASS: Record<EvidenceLabel, string> = {
  Verified: 'badge badge-verified',
  'Version-dependent': 'badge badge-version',
  Unverified: 'badge badge-unverified',
  Recommendation: 'badge badge-recommendation'
};

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  label,
  citationIds = [],
  onSelectCitation
}) => {
  return (
    <span className="evidence-row">
      <span className={BADGE_CLASS[label]}>{label}</span>
      {citationIds.map((id) => {
        const src = SOURCE_MAP[id];
        if (!src) return null;
        return (
          <button
            key={id}
            type="button"
            className="citation-pill"
            title={`${src.name} (${src.publisher}, checked ${src.accessDate})`}
            onClick={() => onSelectCitation?.(id)}
          >
            [{id}]
          </button>
        );
      })}
    </span>
  );
};
