import React from 'react';
import { EvidenceBadge } from './EvidenceBadge';

interface ArchitectureDiagramProps {
  onSelectCitation?: (sourceId: string) => void;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ onSelectCitation }) => {
  return (
    <section className="card diagram-card" aria-labelledby="arch-diagram-title">
      <div className="card-header-row">
        <div>
          <h3 id="arch-diagram-title">How Hermes Agent Fits Together (8 GB MacBook Air View)</h3>
          <p className="muted">
            Hermes Agent is the local coordinator on your Mac; the LLM runs remotely (never locally on 8 GB RAM).
          </p>
        </div>
        <EvidenceBadge label="Verified" citationIds={['S1', 'S6', 'S8', 'S14']} onSelectCitation={onSelectCitation} />
      </div>

      <div className="diagram-svg-wrap" role="img" aria-label="Architecture diagram showing User surfaces connecting to Hermes Agent Core, which connects outward to Remote Model Providers (64K+ context), Tools, Skills, Integrations/MCP, and Bot Mode or Messaging Gateways, while Local LLM on 8 GB MacBook Air is ruled out.">
        <svg viewBox="0 0 880 340" className="arch-svg" width="100%" height="auto">
          <rect x="14" y="24" width="190" height="122" rx="10" className="svg-box svg-surface" />
          <text x="109" y="52" textAnchor="middle" className="svg-title">1. Your Surfaces</text>
          <text x="109" y="74" textAnchor="middle" className="svg-body">CLI / Ink TUI (low RAM)</text>
          <text x="109" y="94" textAnchor="middle" className="svg-body">Desktop App (Apple Silicon)</text>
          <text x="109" y="114" textAnchor="middle" className="svg-body">Bot Mode (Profiles UI)</text>
          <text x="109" y="134" textAnchor="middle" className="svg-body">Gateway: Telegram, Discord…</text>

          <line x1="204" y1="85" x2="278" y2="85" className="svg-arrow" />
          <polygon points="278,80 288,85 278,90" className="svg-arrowhead" />

          <rect x="290" y="16" width="270" height="150" rx="12" className="svg-box svg-core" />
          <text x="425" y="44" textAnchor="middle" className="svg-title">2. Hermes Agent Harness</text>
          <text x="425" y="66" textAnchor="middle" className="svg-body">MIT Open-Source Python + Node</text>
          <text x="425" y="88" textAnchor="middle" className="svg-body">~/.hermes/config.yaml + .env</text>
          <text x="425" y="108" textAnchor="middle" className="svg-body">SOUL.md + MEMORY.md + USER.md</text>
          <text x="425" y="128" textAnchor="middle" className="svg-body">Safety: manual approvals + denylist</text>
          <text x="425" y="148" textAnchor="middle" className="svg-body">Profiles: isolated per project/bot</text>

          <line x1="560" y1="78" x2="634" y2="78" className="svg-arrow" />
          <polygon points="634,73 644,78 634,83" className="svg-arrowhead" />

          <rect x="646" y="16" width="220" height="130" rx="10" className="svg-box svg-provider" />
          <text x="756" y="44" textAnchor="middle" className="svg-title">3. Remote Model Provider</text>
          <text x="756" y="66" textAnchor="middle" className="svg-body">Minimum 64K Context Required</text>
          <text x="756" y="88" textAnchor="middle" className="svg-body">OpenRouter :free (50 req/day)</text>
          <text x="756" y="108" textAnchor="middle" className="svg-body">Gemini API Free (non-PII only)</text>
          <text x="756" y="128" textAnchor="middle" className="svg-body">Paid APIs optional (not required)</text>

          <rect x="646" y="164" width="220" height="72" rx="10" className="svg-box svg-blocked" />
          <text x="756" y="190" textAnchor="middle" className="svg-title-warn">Local LLM (Ruled Out)</text>
          <text x="756" y="210" textAnchor="middle" className="svg-body">8 GB MacBook Air cannot fit</text>
          <text x="756" y="226" textAnchor="middle" className="svg-body">64K context + ≥4-bit weights</text>

          <line x1="350" y1="166" x2="210" y2="232" className="svg-arrow" />
          <line x1="425" y1="166" x2="425" y2="232" className="svg-arrow" />
          <line x1="500" y1="166" x2="555" y2="232" className="svg-arrow" />

          <rect x="14" y="236" width="266" height="88" rx="10" className="svg-box svg-sub" />
          <text x="147" y="262" textAnchor="middle" className="svg-title">4. Tools &amp; Backends</text>
          <text x="147" y="284" textAnchor="middle" className="svg-body">read_file / write_file / terminal</text>
          <text x="147" y="304" textAnchor="middle" className="svg-body">Keyless web_search / ddgs / local</text>

          <rect x="294" y="236" width="266" height="88" rx="10" className="svg-box svg-sub" />
          <text x="427" y="262" textAnchor="middle" className="svg-title">5. Skills (SKILL.md)</text>
          <text x="427" y="284" textAnchor="middle" className="svg-body">~/.hermes/skills/ (agentskills.io)</text>
          <text x="427" y="304" textAnchor="middle" className="svg-body">Bundled, Official, or Portable</text>

          <rect x="574" y="236" width="292" height="88" rx="10" className="svg-box svg-sub" />
          <text x="720" y="262" textAnchor="middle" className="svg-title">6. Integrations &amp; Bot/Gateway</text>
          <text x="720" y="284" textAnchor="middle" className="svg-body">MCP servers (filtered + scoped)</text>
          <text x="720" y="304" textAnchor="middle" className="svg-body">Bot Mode roster &amp; Messaging Bots</text>
        </svg>
      </div>

      <details className="expandable-note">
        <summary>Plain-text breakdown of all 6 architecture components</summary>
        <ol className="compact-list">
          <li><strong>Surfaces:</strong> CLI (`hermes`), Ink TUI (`hermes --tui`), Desktop (`Hermes Agent.app` on Apple Silicon macOS 13+), Bot Mode tab, and Messaging Gateway.</li>
          <li><strong>Agent Core:</strong> Loads `SOUL.md`, `MEMORY.md`, `USER.md`, `.hermes.md`, enforces safety approvals, and orchestrates tool calls.</li>
          <li><strong>Model Provider (Remote):</strong> Required for Hermes AI turns (≥64K context). On 8 GB MacBook Air, local LLMs are ruled out; zero-cost remote tiers have strict caps &amp; privacy limits.</li>
          <li><strong>Tools:</strong> File operations, terminal commands, and web search/extract (keyless rotation or DuckDuckGo `ddgs`).</li>
          <li><strong>Skills:</strong> Modular `SKILL.md` guides loaded on demand so prompts stay small.</li>
          <li><strong>Integrations &amp; Bots:</strong> MCP servers and isolated Bot Mode profiles or gateway messaging accounts.</li>
        </ol>
      </details>
    </section>
  );
};
