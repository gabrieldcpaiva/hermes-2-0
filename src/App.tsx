import React, { useEffect, useMemo, useState } from 'react';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { CopyBlock } from './components/CopyBlock';
import { EvidenceBadge } from './components/EvidenceBadge';
import { InteractiveChecklist } from './components/InteractiveChecklist';
import { UseCaseExplorer } from './components/UseCaseExplorer';
import { RESEARCH_DATE, SOURCE_MAP, SOURCES } from './data/citations';
import { GLOSSARY } from './data/glossary';
import {
  CONFIGURE_SAFELY_BLOCKS,
  CURATED_SKILLS,
  INSTALL_COMMANDS,
  PROVIDER_ZERO_COST_MATRIX,
  SKILL_REVIEW_CHECKLIST,
  START_HERE_BLOCKS,
  TROUBLESHOOTING_FLOWS
} from './data/lessons';
import { INTERACTIVE_CHECKLISTS, RESOURCE_ARTIFACTS } from './data/resources';
import { LearningPace, NavSectionId } from './data/types';
import { USE_CASES } from './data/useCases';

const STORAGE_KEY_PROGRESS = 'hermes_free_hub_progress_v1';
const STORAGE_KEY_LOCATION = 'hermes_free_hub_location_v1';

interface SavedLocation {
  section: NavSectionId;
  pace: LearningPace;
  selectedCaseId: string;
  updatedAt: string;
}

const SECTIONS: {
  id: NavSectionId;
  step: string;
  label: string;
  time: string;
  level: string;
  shortDesc: string;
}[] = [
  {
    id: 'start-here',
    step: 'A',
    label: 'Start Here',
    time: '~12 min',
    level: 'Beginner',
    shortDesc: 'What Hermes is/isn’t, 8 GB Mac limit, free-first reality, architecture & Hermes Bots.'
  },
  {
    id: 'install',
    step: 'B',
    label: 'Install & First Success',
    time: '~15 min',
    level: 'Beginner',
    shortDesc: 'Verified commands, provider truth table, and $0 non-LLM first success.'
  },
  {
    id: 'configure',
    step: 'C',
    label: 'Configure Safely',
    time: '~15 min',
    level: 'Beginner -> Intermediate',
    shortDesc: 'Safe approvals, file map, backups, Day-1 checklist & Week-1 schedule.'
  },
  {
    id: 'skills',
    step: 'D',
    label: 'Skills & Integrations',
    time: '~12 min',
    level: 'Intermediate',
    shortDesc: 'Verified native skills, portable prompts & 10-point security review.'
  },
  {
    id: 'use-cases',
    step: 'E',
    label: '10 Use Cases',
    time: 'Browse at your pace',
    level: 'Practical',
    shortDesc: 'UGC, video workflow & 8 practical $0 blueprints (6 ethical service options).'
  },
  {
    id: 'resources',
    step: 'F',
    label: 'Resource Library',
    time: 'Copy & reuse',
    level: 'All levels',
    shortDesc: 'Checklists, safe policies, intake form, verified configs & portable prompts.'
  },
  {
    id: 'troubleshooting',
    step: 'G',
    label: 'Troubleshooting',
    time: 'As needed',
    level: 'Safety',
    shortDesc: '9 diagnostic flows + stop, revoke, rotate, restore & provider-change plan.'
  },
  {
    id: 'glossary-sources',
    step: 'H',
    label: 'Glossary & Sources',
    time: 'Reference',
    level: 'All levels',
    shortDesc: 'Searchable terminology & 23-source verified ledger.'
  }
];

function safeReadJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSectionId>('start-here');
  const [pace, setPace] = useState<LearningPace>('quick-start');
  const [globalQuery, setGlobalQuery] = useState<string>('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(USE_CASES[0].id);
  const [highlightedSourceId, setHighlightedSourceId] = useState<string | null>(null);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    return safeReadJson<Record<string, boolean>>(STORAGE_KEY_PROGRESS) ?? {};
  });
  const [savedLocation, setSavedLocation] = useState<SavedLocation | null>(() => {
    return safeReadJson<SavedLocation>(STORAGE_KEY_LOCATION);
  });
  const [storageNotice, setStorageNotice] = useState<string>('');
  const [resourceFilter, setResourceFilter] = useState<string>('all');
  const [glossaryFilter, setGlossaryFilter] = useState<string>('all');
  const [troubleFilter, setTroubleFilter] = useState<string>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }, [checkedIds]);

  const navigateTo = (section: NavSectionId, nextPace?: LearningPace) => {
    setActiveSection(section);
    const resolvedPace = nextPace ?? pace;
    if (nextPace) setPace(nextPace);
    const loc: SavedLocation = {
      section,
      pace: resolvedPace,
      selectedCaseId,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setSavedLocation(loc);
    try {
      window.localStorage.setItem(STORAGE_KEY_LOCATION, JSON.stringify(loc));
    } catch {
      // Ignore
    }
  };

  const handleSelectCitation = (sourceId: string) => {
    setHighlightedSourceId(sourceId);
    navigateTo('glossary-sources');
    window.setTimeout(() => {
      const el = document.getElementById(`source-row-${sourceId}`);
      el?.scrollIntoView({ behavior: 'auto', block: 'center' });
    }, 60);
  };

  const handleToggleCheck = (itemId: string) => {
    setCheckedIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleResetGroup = (_groupId: string, itemIds: string[]) => {
    setCheckedIds((prev) => {
      const next = { ...prev };
      itemIds.forEach((id) => delete next[id]);
      return next;
    });
    setStorageNotice('Checklist group reset.');
    window.setTimeout(() => setStorageNotice(''), 2500);
  };

  const handleResetAllLocalData = () => {
    setCheckedIds({});
    setSavedLocation(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY_PROGRESS);
      window.localStorage.removeItem(STORAGE_KEY_LOCATION);
    } catch {
      // Ignore
    }
    setStorageNotice('All locally stored checklist progress and bookmark location cleared.');
    window.setTimeout(() => setStorageNotice(''), 3500);
  };

  const totalChecklistItems = useMemo(
    () => INTERACTIVE_CHECKLISTS.reduce((sum, g) => sum + g.items.length, 0),
    []
  );
  const completedChecklistItems = useMemo(
    () =>
      INTERACTIVE_CHECKLISTS.reduce(
        (sum, g) => sum + g.items.filter((i) => checkedIds[i.id]).length,
        0
      ),
    [checkedIds]
  );

  const searchHits = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return null;
    const lessons = [...START_HERE_BLOCKS, ...CONFIGURE_SAFELY_BLOCKS].filter((b) =>
      `${b.title} ${b.summary} ${b.criticalWarning ?? ''} ${b.expandableDetail ?? ''}`
        .toLowerCase()
        .includes(q)
    );
    const skills = CURATED_SKILLS.filter((s) =>
      `${s.name} ${s.purpose} ${s.limitations}`.toLowerCase().includes(q)
    );
    const cases = USE_CASES.filter((c) => Object.values(c).join(' ').toLowerCase().includes(q));
    const resources = RESOURCE_ARTIFACTS.filter((r) =>
      `${r.title} ${r.summary} ${r.content}`.toLowerCase().includes(q)
    );
    const glossary = GLOSSARY.filter((g) =>
      `${g.term} ${g.definition} ${g.whyItMatters}`.toLowerCase().includes(q)
    );
    const troubleshooting = TROUBLESHOOTING_FLOWS.filter((t) =>
      `${t.category} ${t.symptom} ${t.stopRevokeRestore}`.toLowerCase().includes(q)
    );
    return { lessons, skills, cases, resources, glossary, troubleshooting };
  }, [globalQuery]);

  const filteredResources = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return RESOURCE_ARTIFACTS.filter((r) => {
      if (resourceFilter !== 'all' && r.category !== resourceFilter) return false;
      if (q && !`${r.title} ${r.summary} ${r.content}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [resourceFilter, globalQuery]);

  const filteredGlossary = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return GLOSSARY.filter((g) => {
      if (glossaryFilter !== 'all' && g.category !== glossaryFilter) return false;
      if (q && !`${g.term} ${g.definition} ${g.whyItMatters}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [glossaryFilter, globalQuery]);

  const filteredTroubleshooting = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return TROUBLESHOOTING_FLOWS.filter((t) => {
      if (troubleFilter !== 'all' && t.category !== troubleFilter) return false;
      if (
        q &&
        !`${t.category} ${t.symptom} ${t.likelyCauses.join(' ')} ${t.safeDiagnosticSteps.join(' ')} ${t.stopRevokeRestore}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [troubleFilter, globalQuery]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand-block">
            <span className="brand-eyebrow">Local-First Field Guide · Verified {RESEARCH_DATE}</span>
            <h1 className="brand-title">Hermes Agent Free-First Learning Hub</h1>
            <p className="brand-subtitle">
              Built for a MacBook Air (8 GB RAM) · Zero additional spend · No local LLMs · No accounts or tracking
            </p>
          </div>

          <div className="header-tools">
            <label className="search-wrap">
              <span className="sr-only">Search lessons, skills, use cases, resources, and glossary</span>
              <input
                type="search"
                className="search-input"
                placeholder="Search lessons, skills, cases, glossary…"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
              />
              {globalQuery && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setGlobalQuery('')}
                >
                  Clear
                </button>
              )}
            </label>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              Print / Save as PDF
            </button>
          </div>
        </div>

        <nav className="main-nav" aria-label="Course sections">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                className={`nav-tab ${isActive ? 'nav-tab-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => navigateTo(sec.id)}
              >
                <span className="nav-step">{sec.step}</span>
                <span>{sec.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main id="main-content" className="main-content" tabIndex={-1}>
        {/* Permanent Calm Guardrails Banner */}
        <section className="callout callout-critical" aria-label="Core safety and hardware boundaries">
          <div className="guardrail-grid">
            <div>
              <strong>1. Zero Additional Spend:</strong> No lesson, setup step, or use case requires a paid API,
              subscription, trial, or payment card.
            </div>
            <div>
              <strong>2. No Local LLMs (8 GB MacBook Air):</strong> Local model inference is ruled out here because
              Hermes requires ≥64K context + ≥4-bit weights.
            </div>
            <div>
              <strong>3. Honest Free-API Caveat:</strong> Free remote tiers (OpenRouter <code>:free</code> 50 req/day,
              Gemini unpaid quota) have strict limits &amp; logging terms — non-LLM workflows are the guaranteed $0 path.
            </div>
          </div>
        </section>

        {/* Path Picker + Where Was I + Storage Disclosure */}
        <section className="card path-picker-card" aria-labelledby="path-picker-heading">
          <div className="path-picker-top">
            <div>
              <h2 id="path-picker-heading">Choose Your Pace (Inclusive, Calm Structure)</h2>
              <p className="muted">
                Designed with predictable chunks, clear stopping points, and zero streak pressure. Progress:{' '}
                <strong>
                  {completedChecklistItems} / {totalChecklistItems}
                </strong>{' '}
                checklist steps done.
              </p>
            </div>
            {savedLocation && (
              <div className="where-was-i-box">
                <span>
                  Last visited: <strong>{SECTIONS.find((s) => s.id === savedLocation.section)?.label}</strong> ({savedLocation.updatedAt})
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedCaseId(savedLocation.selectedCaseId);
                    navigateTo(savedLocation.section, savedLocation.pace);
                  }}
                >
                  Where was I?
                </button>
              </div>
            )}
          </div>

          <div className="pace-buttons" role="group" aria-label="Learning pace modes">
            <button
              type="button"
              className={`pace-btn ${pace === 'quick-start' ? 'pace-btn-active' : ''}`}
              onClick={() => navigateTo('install', 'quick-start')}
            >
              <strong>Quick Start</strong>
              <span>Jump straight to safe setup &amp; first success (~15 min)</span>
            </button>
            <button
              type="button"
              className={`pace-btn ${pace === 'five-minutes' ? 'pace-btn-active' : ''}`}
              onClick={() => navigateTo('resources', 'five-minutes')}
            >
              <strong>I Have 5 Minutes</strong>
              <span>Grab one checklist or portable prompt &amp; stop cleanly</span>
            </button>
            <button
              type="button"
              className={`pace-btn ${pace === 'deep-dive' ? 'pace-btn-active' : ''}`}
              onClick={() => navigateTo('start-here', 'deep-dive')}
            >
              <strong>Deep Dive</strong>
              <span>Walk step A → H in full with every source citation</span>
            </button>
          </div>

          <div className="storage-disclosure">
            <span>
              <strong>Local Storage Disclosure:</strong> Checklist marks and your last-visited section are stored
              strictly in your browser’s <code>localStorage</code> on this device. Nothing is uploaded, tracked, or sent
              to any server.
            </span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleResetAllLocalData}>
              Reset all local progress
            </button>
          </div>
          {storageNotice && (
            <p className="status-toast" role="status">
              {storageNotice}
            </p>
          )}
        </section>

        {/* Global Search Quick Jump Results */}
        {searchHits && (
          <section className="card search-results-card" aria-label="Global search matches">
            <div className="card-header-row">
              <h2>Search Matches for “{globalQuery}”</h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setGlobalQuery('')}>
                Close search
              </button>
            </div>
            {searchHits.lessons.length +
              searchHits.skills.length +
              searchHits.cases.length +
              searchHits.resources.length +
              searchHits.glossary.length +
              searchHits.troubleshooting.length ===
            0 ? (
              <p className="muted">
                No entries matched “{globalQuery}”. Try searching terms like <code>OpenRouter</code>,{' '}
                <code>Bot Mode</code>, <code>UGC</code>, <code>Shotcut</code>, or <code>manual</code>.
              </p>
            ) : (
              <div className="search-hit-groups">
                {searchHits.lessons.length > 0 && (
                  <div>
                    <strong>Lessons ({searchHits.lessons.length}):</strong>{' '}
                    {searchHits.lessons.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        className="chip-link"
                        onClick={() =>
                          navigateTo(
                            START_HERE_BLOCKS.some((b) => b.id === l.id) ? 'start-here' : 'configure'
                          )
                        }
                      >
                        {l.title}
                      </button>
                    ))}
                  </div>
                )}
                {searchHits.skills.length > 0 && (
                  <div>
                    <strong>Skills ({searchHits.skills.length}):</strong>{' '}
                    {searchHits.skills.map((s) => (
                      <button key={s.id} type="button" className="chip-link" onClick={() => navigateTo('skills')}>
                        {s.name}
                      </button>
                    ))}
                  </div>
                )}
                {searchHits.cases.length > 0 && (
                  <div>
                    <strong>Use Cases ({searchHits.cases.length}):</strong>{' '}
                    {searchHits.cases.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className="chip-link"
                        onClick={() => {
                          setSelectedCaseId(c.id);
                          navigateTo('use-cases');
                        }}
                      >
                        {c.title}
                      </button>
                    ))}
                  </div>
                )}
                {searchHits.resources.length > 0 && (
                  <div>
                    <strong>Resources ({searchHits.resources.length}):</strong>{' '}
                    {searchHits.resources.map((r) => (
                      <button key={r.id} type="button" className="chip-link" onClick={() => navigateTo('resources')}>
                        {r.title}
                      </button>
                    ))}
                  </div>
                )}
                {searchHits.troubleshooting.length > 0 && (
                  <div>
                    <strong>Troubleshooting ({searchHits.troubleshooting.length}):</strong>{' '}
                    {searchHits.troubleshooting.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className="chip-link"
                        onClick={() => navigateTo('troubleshooting')}
                      >
                        {t.category}
                      </button>
                    ))}
                  </div>
                )}
                {searchHits.glossary.length > 0 && (
                  <div>
                    <strong>Glossary ({searchHits.glossary.length}):</strong>{' '}
                    {searchHits.glossary.map((g) => (
                      <button
                        key={g.term}
                        type="button"
                        className="chip-link"
                        onClick={() => navigateTo('glossary-sources')}
                      >
                        {g.term}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* SECTION A: START HERE */}
        {activeSection === 'start-here' && (
          <div className="section-stack">
            <section className="card" aria-labelledby="course-map-heading">
              <h2 id="course-map-heading">Course Map: Beginner to Practical Mastery</h2>
              <p className="muted">
                Follow in order, or jump straight to what you need. Each block has an honest time estimate and stopping point.
              </p>
              <div className="course-map-grid">
                {SECTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="course-map-tile"
                    onClick={() => navigateTo(s.id)}
                  >
                    <div className="course-map-top">
                      <span className="nav-step">{s.step}</span>
                      <span className="tag">{s.level}</span>
                      <span className="muted">{s.time}</span>
                    </div>
                    <h3>{s.label}</h3>
                    <p>{s.shortDesc}</p>
                  </button>
                ))}
              </div>
            </section>

            {START_HERE_BLOCKS.map((block) => (
              <article key={block.id} className="card lesson-card">
                <div className="card-header-row">
                  <div>
                    <h3>{block.title}</h3>
                    {block.timeEstimate && <span className="muted">Estimated read: {block.timeEstimate}</span>}
                  </div>
                  <EvidenceBadge
                    label={block.evidence}
                    citationIds={block.citationIds}
                    onSelectCitation={handleSelectCitation}
                  />
                </div>
                <p>{block.summary}</p>
                {block.criticalWarning && (
                  <div className="callout callout-warn">
                    <strong>Important Boundary:</strong> {block.criticalWarning}
                  </div>
                )}
                {block.expandableDetail && (
                  <details className="expandable-note">
                    <summary>Optional background detail</summary>
                    <p>{block.expandableDetail}</p>
                  </details>
                )}
                {block.stopHereCue && (
                  <p className="stop-cue">
                    <strong>Good stopping point:</strong> {block.stopHereCue}
                  </p>
                )}
              </article>
            ))}

            <ArchitectureDiagram onSelectCitation={handleSelectCitation} />
          </div>
        )}

        {/* SECTION B: INSTALLATION & FIRST SUCCESS */}
        {activeSection === 'install' && (
          <div className="section-stack">
            <section className="card">
              <div className="card-header-row">
                <div>
                  <h2>B. Installation &amp; Zero-Cost First Success</h2>
                  <p className="muted">
                    Time estimate: ~15 min · Supported environments verified against official Nous Research docs ({RESEARCH_DATE}).
                  </p>
                </div>
                <EvidenceBadge label="Verified" citationIds={['S4', 'S5', 'S6']} onSelectCitation={handleSelectCitation} />
              </div>

              <div className="callout callout-warn">
                <strong>MacBook Air Compatibility Check Before Downloading:</strong>
                <ul className="compact-list">
                  <li>
                    <strong>Apple Silicon (M1/M2/M3 `arm64`) + macOS 13 Ventura+:</strong> Eligible for{' '}
                    <code>Hermes Agent.app</code> Desktop DMG OR the lightweight CLI (<code>install.sh</code>). On 8 GB RAM,
                    the CLI (<code>hermes --tui</code>) leaves significantly more memory free than Electron Desktop.
                  </li>
                  <li>
                    <strong>Intel Mac (`x86_64`) or macOS 12 Monterey:</strong> Desktop bundle is{' '}
                    <strong>not supported</strong> — use <code>install.sh</code> in Terminal instead.
                  </li>
                  <li>
                    <strong>Unsupported methods:</strong> Do NOT use <code>pip install hermes-agent</code> or{' '}
                    <code>brew install hermes-agent</code>. Only download from official <code>nousresearch.com</code>{' '}
                    subdomains or <code>github.com/NousResearch/hermes-agent</code>.
                  </li>
                </ul>
              </div>
            </section>

            <section className="card">
              <div className="card-header-row">
                <h3>Provider &amp; Zero-Cost Model Reality Table</h3>
                <EvidenceBadge label="Verified" citationIds={['S6', 'S20', 'S21', 'S22', 'S23']} onSelectCitation={handleSelectCitation} />
              </div>
              <p className="muted">
                Hermes Agent cannot run AI turns without an accessible ≥64K-context model. Below is what is genuinely
                free vs. capped/caveated as of {RESEARCH_DATE}:
              </p>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Route / Provider</th>
                      <th>Card Required?</th>
                      <th>Quotas &amp; Limits</th>
                      <th>Privacy / Data Terms</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROVIDER_ZERO_COST_MATRIX.map((row) => (
                      <tr key={row.provider}>
                        <td>
                          <strong>{row.provider}</strong>
                          <div className="muted">{row.notes}</div>
                        </td>
                        <td>{row.cardRequired}</td>
                        <td>{row.quotaOrLimit}</td>
                        <td>{row.privacyAndDataTerms}</td>
                        <td>
                          <EvidenceBadge
                            label={row.status}
                            citationIds={row.citationIds}
                            onSelectCitation={handleSelectCitation}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="card">
              <h3>Step-by-Step Terminal Commands (Beginner-Safe)</h3>
              <p className="muted">
                Every command below is labeled with its verification status. Never enter a payment card during setup.
              </p>
              <div className="commands-stack">
                {INSTALL_COMMANDS.map((cmd) => (
                  <div key={cmd.id} className="command-item">
                    <div className="card-header-row">
                      <div>
                        <h4>{cmd.label}</h4>
                        <span className="tag">{cmd.platform}</span>
                      </div>
                      <EvidenceBadge
                        label={cmd.evidence}
                        citationIds={cmd.citationIds}
                        onSelectCitation={handleSelectCitation}
                      />
                    </div>
                    <p>{cmd.explanation}</p>
                    {cmd.versionNote && <p className="muted">Note: {cmd.versionNote}</p>}
                    <CopyBlock text={cmd.command} languageHint="bash / CLI" />
                  </div>
                ))}
              </div>
            </section>

            <section className="card card-highlight">
              <div className="card-header-row">
                <div>
                  <h3>Zero-Cost Fallback First-Success Exercise (Works Even Without Any API Key)</h3>
                  <p className="muted">
                    Important: this exercise uses local non-LLM tools / portable structured templates — it does NOT pretend
                    to be live Hermes model execution.
                  </p>
                </div>
                <EvidenceBadge label="Recommendation" citationIds={['S6', 'S17']} onSelectCitation={handleSelectCitation} />
              </div>
              <ol className="compact-list">
                <li>Create a clean sandbox folder: <code>mkdir -p ~/hermes-sandbox/first-success</code>.</li>
                <li>Copy the <strong>Project Context (.hermes.md)</strong> and <strong>Data-Minimizing Client Intake Form</strong> from the Resource Library into that folder.</li>
                <li>If you installed Hermes CLI, test the zero-LLM citation ledger offline: run <code>python ~/.hermes/skills/research/grounded-citations/scripts/sources.py --help</code>.</li>
                <li>Complete one sample brief manually (or paste a non-confidential public prompt into a card-free tier if available). Save your verified draft in <code>~/hermes-sandbox/first-success/</code>.</li>
              </ol>
              <p className="stop-cue">
                <strong>Good stopping point:</strong> Once your sandbox folder, safe policy, and first brief exist, you have a working $0 setup!
              </p>
            </section>
          </div>
        )}

        {/* SECTION C: CONFIGURE SAFELY */}
        {activeSection === 'configure' && (
          <div className="section-stack">
            {CONFIGURE_SAFELY_BLOCKS.map((block) => (
              <article key={block.id} className="card lesson-card">
                <div className="card-header-row">
                  <div>
                    <h3>{block.title}</h3>
                    {block.timeEstimate && <span className="muted">Estimated read: {block.timeEstimate}</span>}
                  </div>
                  <EvidenceBadge
                    label={block.evidence}
                    citationIds={block.citationIds}
                    onSelectCitation={handleSelectCitation}
                  />
                </div>
                <p>{block.summary}</p>
                {block.criticalWarning && (
                  <div className="callout callout-critical">
                    <strong>Critical Safety Warning:</strong> {block.criticalWarning}
                  </div>
                )}
                {block.expandableDetail && (
                  <details className="expandable-note">
                    <summary>Optional guidance</summary>
                    <p>{block.expandableDetail}</p>
                  </details>
                )}
                {block.stopHereCue && (
                  <p className="stop-cue">
                    <strong>Good stopping point:</strong> {block.stopHereCue}
                  </p>
                )}
              </article>
            ))}

            <section className="card">
              <div className="card-header-row">
                <h3>Repeatable Test-Before-Trusting Procedure</h3>
                <EvidenceBadge label="Recommendation" citationIds={['S11', 'S13', 'S16']} onSelectCitation={handleSelectCitation} />
              </div>
              <ol className="compact-list">
                <li><strong>Isolate:</strong> Create or switch to a throwaway profile (`hermes profile create test-run --no-credentials`).</li>
                <li><strong>Restrict:</strong> Confirm `approvals.mode: manual` and work inside `~/hermes-sandbox/test-run/` with synthetic/public sample files only.</li>
                <li><strong>Dry-run:</strong> Run one small bounded prompt (`-q` or 1 turn) and watch every tool call it proposes.</li>
                <li><strong>Verify on disk:</strong> Read the actual output files on disk (don’t trust chat summaries alone).</li>
                <li><strong>Keep or roll back:</strong> Back up working configs (`hermes backup`) or delete the test profile cleanly.</li>
              </ol>
            </section>

            <div className="checklists-stack">
              {INTERACTIVE_CHECKLISTS.map((group) => (
                <InteractiveChecklist
                  key={group.id}
                  group={group}
                  checkedIds={checkedIds}
                  onToggle={handleToggleCheck}
                  onResetGroup={handleResetGroup}
                />
              ))}
            </div>
          </div>
        )}

        {/* SECTION D: SKILLS & INTEGRATIONS */}
        {activeSection === 'skills' && (
          <div className="section-stack">
            <section className="card">
              <div className="card-header-row">
                <div>
                  <h2>D. Skills, Integrations &amp; Portable Workflows</h2>
                  <p className="muted">
                    Hermes skills follow the <code>agentskills.io</code> <code>SKILL.md</code> standard under{' '}
                    <code>~/.hermes/skills/</code>. Distinguish official bundled/optional skills from community Skills Hub
                    listings and portable non-Hermes prompts.
                  </p>
                </div>
                <EvidenceBadge label="Verified" citationIds={['S16', 'S17']} onSelectCitation={handleSelectCitation} />
              </div>

              <div className="callout callout-info">
                <strong>Trust Levels in Hermes Skills Hub:</strong> <code>builtin</code> (ships with Hermes) →{' '}
                <code>official</code> (<code>official/...</code> optional skills) → <code>trusted</code> (verified vendor
                repos like openai/anthropics/makenotion) → <code>community</code> (third-party repos/URLs). Hermes’s
                security scanner blocks <code>dangerous</code> verdicts even with <code>--force</code>.
              </div>
            </section>

            <div className="skills-grid">
              {CURATED_SKILLS.map((skill) => (
                <article key={skill.id} className="card skill-card">
                  <div className="card-header-row">
                    <div>
                      <span className="case-role-pill">{skill.sourceType}</span>
                      <h3>{skill.name}</h3>
                    </div>
                    <EvidenceBadge
                      label={skill.evidence}
                      citationIds={skill.citationIds}
                      onSelectCitation={handleSelectCitation}
                    />
                  </div>
                  <p>{skill.purpose}</p>
                  <dl className="meta-dl">
                    <dt>Location / Install</dt>
                    <dd><code>{skill.installPathOrCommand}</code></dd>
                    <dt>Version &amp; License</dt>
                    <dd>{skill.version} · {skill.license} · Platforms: {skill.platforms}</dd>
                    <dt>Maintenance &amp; Trust</dt>
                    <dd>{skill.maintenanceStatus} ({skill.trustLevel})</dd>
                    <dt>Cost Profile</dt>
                    <dd>{skill.costProfile}</dd>
                    <dt>Permissions</dt>
                    <dd>{skill.permissionsRequired}</dd>
                    <dt>Input → Output</dt>
                    <dd>{skill.expectedInput} → {skill.expectedOutput}</dd>
                    <dt>Limitations</dt>
                    <dd>{skill.limitations}</dd>
                    <dt>Safe Test</dt>
                    <dd>{skill.safeTestProcedure}</dd>
                  </dl>
                  <CopyBlock label="Starter command / prompt" text={skill.starterPromptOrCommand} />
                </article>
              ))}
            </div>

            <section className="card">
              <div className="card-header-row">
                <h3>10-Point Security Review Checklist for Any Skill or MCP Integration</h3>
                <EvidenceBadge label="Recommendation" citationIds={['S11', 'S16']} onSelectCitation={handleSelectCitation} />
              </div>
              <ol className="compact-list">
                {SKILL_REVIEW_CHECKLIST.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          </div>
        )}

        {/* SECTION E: 10 USE CASES */}
        {activeSection === 'use-cases' && (
          <UseCaseExplorer
            globalQuery={globalQuery}
            selectedCaseId={selectedCaseId}
            onSelectCase={(id) => {
              setSelectedCaseId(id);
              const panel = document.getElementById('use-case-detail-panel');
              panel?.scrollIntoView({ behavior: 'auto', block: 'start' });
            }}
            onSelectCitation={handleSelectCitation}
          />
        )}

        {/* SECTION F: RESOURCE LIBRARY */}
        {activeSection === 'resources' && (
          <div className="section-stack">
            <section className="card">
              <div className="card-header-row">
                <div>
                  <h2>F. Resource Library &amp; Interactive Checklists</h2>
                  <p className="muted">
                    Every config and template includes target file path, prerequisites, replacements, expected result,
                    rollback, security impact, and cost risk.
                  </p>
                </div>
                <div className="filter-pills" role="group" aria-label="Filter resource artifacts">
                  {['all', 'Checklist', 'Policy & Intake', 'Config & Identity', 'Portable Prompt'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`btn btn-sm ${resourceFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setResourceFilter(cat)}
                    >
                      {cat === 'all' ? 'All Resources' : cat}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {filteredResources.length === 0 ? (
              <div className="card empty-state">
                <h3>No matching resources</h3>
                <p>Clear your search or select “All Resources”.</p>
                <button type="button" className="btn btn-primary" onClick={() => setResourceFilter('all')}>
                  Show all resources
                </button>
              </div>
            ) : (
              filteredResources.map((res) => (
                <article key={res.id} className="card resource-card">
                  <div className="card-header-row">
                    <div>
                      <span className="case-role-pill">{res.category}</span>
                      <h3>{res.title}</h3>
                    </div>
                    <EvidenceBadge
                      label={res.evidence}
                      citationIds={res.citationIds}
                      onSelectCitation={handleSelectCitation}
                    />
                  </div>
                  <p>{res.summary}</p>
                  <div className="resource-meta-grid">
                    <div><strong>Target file / location:</strong> <code>{res.targetFileOrLocation}</code></div>
                    <div><strong>Prerequisites:</strong> {res.prerequisites}</div>
                    <div><strong>User replacements:</strong> {res.userReplacements}</div>
                    <div><strong>Expected result:</strong> {res.expectedResult}</div>
                    <div><strong>Rollback / removal:</strong> {res.rollbackOrRemoval}</div>
                    <div><strong>Security implications:</strong> {res.securityImplications}</div>
                    <div><strong>Cost risk:</strong> {res.costRisk}</div>
                    {res.companionFile && (
                      <div><strong>Companion file in repo:</strong> <code>{res.companionFile}</code></div>
                    )}
                  </div>
                  <CopyBlock label={res.title} text={res.content} />
                </article>
              ))
            )}

            <div className="checklists-stack">
              {INTERACTIVE_CHECKLISTS.map((group) => (
                <InteractiveChecklist
                  key={group.id}
                  group={group}
                  checkedIds={checkedIds}
                  onToggle={handleToggleCheck}
                  onResetGroup={handleResetGroup}
                />
              ))}
            </div>
          </div>
        )}

        {/* SECTION G: TROUBLESHOOTING */}
        {activeSection === 'troubleshooting' && (
          <div className="section-stack">
            <section className="card">
              <div className="card-header-row">
                <div>
                  <h2>G. Troubleshooting &amp; Responsible Operation</h2>
                  <p className="muted">
                    Calm diagnostic paths for installation, provider quotas, approvals, 8 GB RAM limits, cost surprises,
                    and suspected unsafe behavior.
                  </p>
                </div>
                <label className="filter-field">
                  <span className="sr-only">Filter diagnostic category</span>
                  <select value={troubleFilter} onChange={(e) => setTroubleFilter(e.target.value)}>
                    <option value="all">All 9 diagnostic flows</option>
                    {TROUBLESHOOTING_FLOWS.map((t) => (
                      <option key={t.id} value={t.category}>
                        {t.category}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="callout callout-critical">
                <strong>Emergency Stop Protocol (If Something Looks Wrong):</strong> 1. Press <code>Ctrl+C</code> or run{' '}
                <code>hermes gateway stop</code>. 2. Remove exposed keys from <code>~/.hermes/.env</code> and revoke them
                at the provider dashboard. 3. Check recent modified files. 4. Restore from your private{' '}
                <code>hermes backup</code> zip or start a clean <code>--no-credentials</code> profile.
              </div>
            </section>

            {filteredTroubleshooting.map((flow) => (
              <article key={flow.id} className="card trouble-card">
                <div className="card-header-row">
                  <div>
                    <span className="case-role-pill">{flow.category}</span>
                    <h3>{flow.symptom}</h3>
                  </div>
                  <EvidenceBadge
                    label={flow.evidence}
                    citationIds={flow.citationIds}
                    onSelectCitation={handleSelectCitation}
                  />
                </div>

                <div className="trouble-grid">
                  <div>
                    <h4>Likely Causes</h4>
                    <ul className="compact-list">
                      {flow.likelyCauses.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Safe Diagnostic Steps</h4>
                    <ol className="compact-list">
                      {flow.safeDiagnosticSteps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="callout callout-warn">
                  <strong>Stop / Revoke / Restore:</strong> {flow.stopRevokeRestore}
                </div>
                <p>
                  <strong>If an optional service changes pricing or terms:</strong> {flow.providerChangeFallback}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* SECTION H: GLOSSARY & SOURCE LEDGER */}
        {activeSection === 'glossary-sources' && (
          <div className="section-stack">
            <section className="card">
              <div className="card-header-row">
                <div>
                  <h2>Glossary ({filteredGlossary.length} terms)</h2>
                  <p className="muted">Plain-language definitions with evidence badges and source links.</p>
                </div>
                <label className="filter-field">
                  <span className="sr-only">Filter glossary category</span>
                  <select value={glossaryFilter} onChange={(e) => setGlossaryFilter(e.target.value)}>
                    <option value="all">All categories</option>
                    <option value="Core Architecture">Core Architecture</option>
                    <option value="Hermes Bots & Profiles">Hermes Bots &amp; Profiles</option>
                    <option value="Files & Memory">Files &amp; Memory</option>
                    <option value="Security & Limits">Security &amp; Limits</option>
                    <option value="Providers & Cost">Providers &amp; Cost</option>
                  </select>
                </label>
              </div>

              <div className="glossary-grid">
                {filteredGlossary.map((g) => (
                  <article key={g.term} className="glossary-item">
                    <div className="card-header-row">
                      <h3>{g.term}</h3>
                      <EvidenceBadge
                        label={g.evidence}
                        citationIds={g.citationIds}
                        onSelectCitation={handleSelectCitation}
                      />
                    </div>
                    <p>{g.definition}</p>
                    <p className="muted">
                      <strong>Why it matters:</strong> {g.whyItMatters}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className="card" aria-labelledby="sources-ledger-heading">
              <div className="card-header-row">
                <div>
                  <h2 id="sources-ledger-heading">Source Ledger &amp; References ({SOURCES.length} Sources)</h2>
                  <p className="muted">
                    Live primary research conducted on <strong>{RESEARCH_DATE}</strong>. Also stored in{' '}
                    <code>docs/SOURCE_LEDGER.md</code>.
                  </p>
                </div>
                {highlightedSourceId && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setHighlightedSourceId(null)}
                  >
                    Clear highlight ({highlightedSourceId})
                  </button>
                )}
              </div>

              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Source &amp; Publisher</th>
                      <th>Status</th>
                      <th>Checked</th>
                      <th>Supported Claims</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOURCES.map((src) => {
                      const isHilite = highlightedSourceId === src.id;
                      return (
                        <tr
                          key={src.id}
                          id={`source-row-${src.id}`}
                          className={isHilite ? 'source-row-highlight' : undefined}
                        >
                          <td><code>{src.id}</code></td>
                          <td>
                            <a href={src.url} target="_blank" rel="noreferrer noopener">
                              {src.name}
                            </a>
                            <div className="muted">{src.publisher}</div>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                src.evidenceStatus === 'Verified'
                                  ? 'badge-verified'
                                  : src.evidenceStatus === 'Version-dependent'
                                  ? 'badge-version'
                                  : src.evidenceStatus === 'Unverified'
                                  ? 'badge-unverified'
                                  : 'badge-recommendation'
                              }`}
                            >
                              {src.evidenceStatus}
                            </span>
                          </td>
                          <td>{src.accessDate}</td>
                          <td>{src.supportedClaims}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <p>
          Hermes Agent Free-First Field Guide · Research date {RESEARCH_DATE} · Local-only app (no accounts, analytics, or
          external data collection). Cited sources: {Object.keys(SOURCE_MAP).length}.
        </p>
      </footer>
    </div>
  );
};

export default App;
