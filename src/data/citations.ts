import { SourceEntry } from './types';

export const RESEARCH_DATE = '2026-12-04';

export const SOURCES: SourceEntry[] = [
  {
    id: 'S1',
    name: 'Hermes Agent GitHub Repository',
    publisher: 'Nous Research',
    url: 'https://github.com/NousResearch/hermes-agent',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'MIT license; open-source self-improving agent; CLI/TUI, messaging gateway, skills, cron, subagents, 6 terminal backends; CLI commands (hermes, hermes model, hermes tools, hermes config, hermes gateway, hermes setup, hermes update, hermes doctor).'
  },
  {
    id: 'S2',
    name: 'Hermes Agent Official Site',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'MIT-licensed free agent harness; model providers & hosted services have separate pricing; Desktop app downloads for macOS and Windows; Nous Portal tiers (Free $0 free models only, Plus $20/mo, Super $100/mo, Ultra $200/mo).'
  },
  {
    id: 'S3',
    name: 'Hermes Agent Docs Index (llms.txt)',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/llms.txt',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Official documentation structure across Getting Started, Using Hermes, Core Features, Automation, Media & Web, Messaging Platforms (21+ platforms: 19 native + IRC/Teams plugins), and Integrations.'
  },
  {
    id: 'S4',
    name: 'Installation Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/installation',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Official install scripts (install.sh / install.ps1); macOS Desktop bundle requires macOS 13 Ventura+ on Apple Silicon (arm64); Intel Macs and macOS 12 or earlier must use install.sh; installer bootstraps uv and PM (Python, Node.js, npm, pnpm, ripgrep, FFmpeg, Chromium).'
  },
  {
    id: 'S5',
    name: 'Platform Support Matrix',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/platform-support',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Tier 1 vs Tier 2 OS support; explicitly marks Intel x86_64 macOS desktop bundles, pip install hermes-agent, and brew install hermes-agent as unsupported.'
  },
  {
    id: 'S6',
    name: 'Quickstart Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/quickstart',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Interactive hermes setup modes including one-time "Free, start now" (nous/welcome, once per OS user in interactive terminal only) and "Blank Slate"; minimum 64K (64,000 tokens) context window requirement; .env vs config.yaml separation; hermes --tui and hermes --continue.'
  },
  {
    id: 'S7',
    name: 'Official Domains & Phishing Safety',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/getting-started/official-domains',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Official Nous Research domains and GitHub/Docker accounts; warnings against lookalike domains, fake crypto tokens (none exist), and mass-mention shortlink scams.'
  },
  {
    id: 'S8',
    name: 'Local Models Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/local-models',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Managed llama.cpp engine enforces >=4-bit quantization floor (never offers <4-bit) and >=64K context window for recommended models; memory fit includes weights, KV cache, runtime buffers, vision projector, and MTP buffers — confirming 8 GB RAM MacBook Air cannot run practical local LLMs.'
  },
  {
    id: 'S9',
    name: 'Configuration Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/configuration',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      '~/.hermes/ directory layout (config.yaml, .env, auth.json, SOUL.md, memories/, skills/, cron/, sessions/, logs/); hermes config set/get/check; config precedence; secret stripping from subprocesses.'
  },
  {
    id: 'S10',
    name: 'Which File Does What?',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/which-file-does-what',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Distinct roles of SOUL.md, USER.md, MEMORY.md, AGENTS.md, and .hermes.md; frozen session-start memory snapshot behavior; single project context file priority (.hermes.md > AGENTS.md > CLAUDE.md > .cursorrules).'
  },
  {
    id: 'S11',
    name: 'Security Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/security',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      '8 security layers; approvals.mode (smart, manual, off); cron_mode/single_query_mode/unattended_mode defaults (deny); Hardline Blocklist above --yolo; HERMES_WRITE_SAFE_ROOT; protected credential path denylist; hermes approvals suggest.'
  },
  {
    id: 'S12',
    name: 'Backup & Transfer Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/backup-and-transfer',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'hermes backup -o <zip> and hermes import <zip>; backup archive includes .env and auth.json (must be kept private).'
  },
  {
    id: 'S13',
    name: 'Profiles Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/profiles',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Isolated profile directories under ~/.hermes/profiles/<name>/; official definitions distinguishing Profile, Agent, Bot Mode bot, Messaging bot, and Subagent; warning never to point two agent processes at the same profile.'
  },
  {
    id: 'S14',
    name: 'Bot Mode Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Bot Mode ships built into Hermes Desktop (on by default) as a UI roster over Hermes profiles; persistent Bot Chat, routines (hermes cron), sections, and @mention handoffs.'
  },
  {
    id: 'S15',
    name: 'Hermes-Bot-Mode Archived Repository',
    publisher: 'Nous Research',
    url: 'https://github.com/NousResearch/Hermes-Bot-Mode',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Standalone desktop plugin repo archived Aug 17, 2026 after Bot Mode shipped in-tree at apps/desktop/src/plugins/hermes-bots/ (hermes-agent #87886).'
  },
  {
    id: 'S16',
    name: 'Skills System Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/skills',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'SKILL.md format compatible with agentskills.io; progressive disclosure; skills.write_approval gate; hermes curator lock; Skills Hub registries; security scanner (--force cannot override dangerous verdict); trust levels (builtin, official, trusted, community); hermes skills audit/check/update.'
  },
  {
    id: 'S17',
    name: 'Bundled & Optional Skills Catalogs',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/reference/skills-catalog',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Verified bundled MIT-licensed skills (research/grounded-citations v1.2.0, media/youtube-content v1.0.0, productivity/google-workspace v1.2.0, email/email-inbox-triage v0.2.0) and optional MIT-licensed skill (official/creative/kanban-video-orchestrator v1.0.0, explicitly a meta-pipeline that does not render video itself).'
  },
  {
    id: 'S18',
    name: 'Web Search & Extract Guide',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/user-guide/features/web-search',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Keyless free-tier rotation across Exa, Parallel, Firecrawl, and Keenable out of the box, plus free DDGS (DuckDuckGo) and self-hosted SearXNG; deterministic web.extract_char_limit (15,000 default).'
  },
  {
    id: 'S19',
    name: 'Providers & Nous Portal Integration Docs',
    publisher: 'Nous Research',
    url: 'https://hermes-agent.nousresearch.com/docs/integrations/providers',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Supported provider catalog (Nous Portal, OpenRouter, Gemini, Hugging Face, NVIDIA NIM, etc.); hermes model vs /model; Nous Hermes-4 chat models are not recommended for Hermes Agent tool loops; Qwen OAuth free tier discontinued 2026-04-15.'
  },
  {
    id: 'S20',
    name: 'Nous Portal Privacy Policy & Terms of Service',
    publisher: 'Nous Research',
    url: 'https://portal.nousresearch.com/privacy',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Updated 2026-11-10: Nous may store and use inference payloads for training/improvement/licensing unless Privacy Mode is enabled in Account Settings (prospective only; does not govern third-party providers); Google user data governed by Limited Use policy.'
  },
  {
    id: 'S21',
    name: 'OpenRouter Pricing & API Limits',
    publisher: 'OpenRouter',
    url: 'https://openrouter.ai/pricing',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Free plan has Payment options: No, 25+ :free models, 50 requests/day and 20 requests/min cap (1,000/day requires >=10 credits purchased). Failed requests count toward daily cap. Data Policy-Based Routing is No on Free plan; some :free endpoints may log/train on prompts.'
  },
  {
    id: 'S22',
    name: 'Google Gemini API Billing & Terms',
    publisher: 'Google',
    url: 'https://aistudio.google.com/docs/terms',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Verified',
    supportedClaims:
      'Effective 2026-03-23: New accounts begin on Free Tier without billing account/card for eligible Flash/Hydrogen models (Pro models paid-only). Outside EEA/Switzerland/UK, Unpaid Services inputs/outputs may be used to improve Google products and read by human reviewers ("Do not submit sensitive, confidential, or personal information").'
  },
  {
    id: 'S23',
    name: 'Third-Party Nous Portal Free Plan Observations',
    publisher: 'Bitdoze / BetterClaw / Tencent Cloud',
    url: 'https://www.betterclaw.io/blog/is-hermes-agent-free',
    accessDate: RESEARCH_DATE,
    evidenceStatus: 'Unverified',
    supportedClaims:
      'Community reports conflict on whether Nous Portal Free ($0) requires card verification during Stripe/account checkout (Apr 2026 guide reported Stripe card binding; Nov 2026 reviews reported no card or could not verify behind login) and list rotating :free IDs (stepfun/step-3.7-flash:free, tencent/hy4-flash:free, upstage/solar-mini4:free). Marked Unverified / Version-dependent.'
  }
];

export const SOURCE_MAP: Record<string, SourceEntry> = Object.fromEntries(
  SOURCES.map((s) => [s.id, s])
);
