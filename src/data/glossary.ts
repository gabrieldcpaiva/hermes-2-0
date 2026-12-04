import { GlossaryEntry } from './types';

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Hermes Agent',
    category: 'Core Architecture',
    definition:
      'An open-source (MIT-licensed) AI agent harness created by Nous Research. It connects an LLM provider to tools (files, terminal, web search, skills, memory, messaging gateway) across CLI, TUI, Desktop, and messaging apps.',
    whyItMatters:
      'Hermes Agent is the orchestration frame — NOT an LLM itself. Without an accessible model provider (at least 64K context), Hermes cannot think or run agent turns.',
    evidence: 'Verified',
    citationIds: ['S1', 'S2', 'S6']
  },
  {
    term: 'Hermes Bots / Bot Mode',
    category: 'Hermes Bots & Profiles',
    definition:
      '"Hermes Bots" is not a separate standalone product. In official Hermes docs, "Bot Mode" is a built-in Hermes Desktop feature (in-tree plugin apps/desktop/src/plugins/hermes-bots/, replacing the archived Hermes-Bot-Mode repo) that displays isolated Hermes profiles as named Bots with avatars, permanent Bot Chats, routines, and @mention handoffs. Informally, people also say "Hermes Bots" for Telegram/Discord/Slack messaging bots connected via `hermes gateway`.',
    whyItMatters:
      'Knowing this distinction prevents confusion and helps you spot unofficial third-party sites or crypto scams misusing the name.',
    evidence: 'Verified',
    citationIds: ['S7', 'S13', 'S14', 'S15']
  },
  {
    term: 'Profile',
    category: 'Hermes Bots & Profiles',
    definition:
      'A completely separate Hermes home directory under ~/.hermes/profiles/<name>/ containing its own config.yaml, .env, SOUL.md, memory, skills, sessions, and cron state.',
    whyItMatters:
      'Profiles keep personal experiments, learning sandboxes, and non-sensitive projects strictly separated. Never point two running agent processes at the same profile.',
    evidence: 'Verified',
    citationIds: ['S13']
  },
  {
    term: 'Messaging Bot',
    category: 'Hermes Bots & Profiles',
    definition:
      'A platform account (Telegram, Discord, Slack, WhatsApp, Signal, Email, etc.) wired to Hermes Agent through `hermes gateway` so you can chat with the same agent from messaging apps.',
    whyItMatters:
      'A messaging bot exposes your computer or gateway to remote chat messages — always restrict user allowlists and DM pairing before enabling one.',
    evidence: 'Verified',
    citationIds: ['S11', 'S13']
  },
  {
    term: 'Subagent (delegate_task)',
    category: 'Hermes Bots & Profiles',
    definition:
      'A temporary child assistant spawned by the `delegate_task` tool for a bounded subtask with a fresh conversation, distinct from a persistent Profile or Bot Mode bot.',
    whyItMatters:
      'Subagents make multiple parallel LLM API requests at once — on rate-limited free tiers (like 20 RPM / 50 RPD on OpenRouter), spawning subagents can exhaust daily quota in seconds.',
    evidence: 'Verified',
    citationIds: ['S13', 'S21']
  },
  {
    term: '64K Context Minimum',
    category: 'Providers & Cost',
    definition:
      'Hermes Agent enforces a minimum 64,000-token context window because system instructions, tool schemas, memory snapshots, and multi-step tool outputs consume substantial context before you even type.',
    whyItMatters:
      'This 64K requirement plus Hermes’s >=4-bit quantization floor is a primary reason local LLMs do not fit safely inside an 8 GB RAM MacBook Air.',
    evidence: 'Verified',
    citationIds: ['S6', 'S8']
  },
  {
    term: 'SKILL.md (agentskills.io)',
    category: 'Core Architecture',
    definition:
      'An open-standard markdown file with YAML frontmatter stored in ~/.hermes/skills/<category>/<name>/SKILL.md. It teaches Hermes repeatable procedures on demand.',
    whyItMatters:
      'Skills use progressive disclosure: only short names/descriptions load into the system prompt; full instructions load only when invoked via `/skill-name` or `skill_view`.',
    evidence: 'Verified',
    citationIds: ['S16']
  },
  {
    term: 'SOUL.md',
    category: 'Files & Memory',
    definition:
      'Your agent’s primary identity and style file (~/.hermes/SOUL.md), edited by you and injected into slot #1 of the system prompt at session start.',
    whyItMatters:
      'Use SOUL.md for durable behavioral boundaries and tone — never store API keys or client secrets inside SOUL.md.',
    evidence: 'Verified',
    citationIds: ['S9', 'S10']
  },
  {
    term: 'MEMORY.md & USER.md',
    category: 'Files & Memory',
    definition:
      'Persistent agent-written memory files in ~/.hermes/memories/ capturing learned conventions (MEMORY.md) and your preferences (USER.md), injected as a frozen snapshot at session start.',
    whyItMatters:
      'Because memory is frozen at session start to preserve prompt caching, mid-session saves apply in the *next* session (or after `hermes sessions refresh-prompts`).',
    evidence: 'Verified',
    citationIds: ['S10']
  },
  {
    term: '.hermes.md / AGENTS.md',
    category: 'Files & Memory',
    definition:
      'Project-scoped context files placed in a working directory. Hermes loads only ONE per session in priority order: .hermes.md > AGENTS.md > CLAUDE.md > .cursorrules.',
    whyItMatters:
      'Treat project context files from untrusted repos or downloads carefully: malicious instructions inside them are a prompt-injection vector (Hermes includes context file scanning).',
    evidence: 'Verified',
    citationIds: ['S10', 'S11']
  },
  {
    term: 'approvals.mode (smart / manual / off)',
    category: 'Security & Limits',
    definition:
      'Setting in ~/.hermes/config.yaml controlling whether dangerous shell commands require human confirmation (`manual`), auxiliary LLM triage + escalation (`smart`), or no prompts (`off` / `--yolo`).',
    whyItMatters:
      'Beginners should switch to `manual` on Day 1 so every risky command pauses for explicit human review.',
    evidence: 'Verified',
    citationIds: ['S11']
  },
  {
    term: 'Hardline Blocklist',
    category: 'Security & Limits',
    definition:
      'An always-on safety floor in Hermes that blocks catastrophic commands (like `rm -rf /`, fork bombs, `mkfs.*`, or piping untrusted URLs to root shell) even if `--yolo` or `approvals.mode: off` is enabled.',
    whyItMatters:
      'It prevents total OS destruction, but it does NOT protect your personal folders, client files, or non-catastrophic mistakes — least privilege and backups remain essential.',
    evidence: 'Verified',
    citationIds: ['S11']
  },
  {
    term: 'HERMES_WRITE_SAFE_ROOT',
    category: 'Security & Limits',
    definition:
      'An optional environment variable restricting `write_file` and `patch` to specific directory prefix(es). Writes outside those prefixes are hard-blocked.',
    whyItMatters:
      'If you set it, include both your safe sandbox project folder AND `~/.hermes` (separated by `:`), or Hermes cannot write its own skills/cron state.',
    evidence: 'Verified',
    citationIds: ['S11']
  },
  {
    term: 'Prompt Injection',
    category: 'Security & Limits',
    definition:
      'Hidden or adversarial instructions embedded inside an untrusted web page, PDF, email, downloaded repo, or skill file that try to hijack an AI agent into running commands or leaking data.',
    whyItMatters:
      'Never let an agent read untrusted files/emails and simultaneously hold unrestricted write, shell, or email-send permissions without human approval.',
    evidence: 'Verified',
    citationIds: ['S11', 'S16']
  },
  {
    term: 'OpenRouter :free Variant',
    category: 'Providers & Cost',
    definition:
      'Model IDs on OpenRouter ending in `:free` (e.g., open-weight models priced at $0/token). OpenRouter’s Free plan requires no payment option, capped at 20 RPM and 50 requests/day.',
    whyItMatters:
      'Every agent tool-call round-trip counts as a request (including errors), so 50/day runs out fast; additionally, Free plan lacks Data Policy-Based Routing and some `:free` providers may log or train on inputs.',
    evidence: 'Verified',
    citationIds: ['S21']
  },
  {
    term: 'Nous Portal',
    category: 'Providers & Cost',
    definition:
      'Nous Research’s hosted gateway (`portal.nousresearch.com`) offering a Free ($0, free models only) tier and paid plans ($20–$200/mo) with bundled Tool Gateway and Hermes Cloud.',
    whyItMatters:
      'Unless you enable Privacy Mode in Account Settings, Nous’s Privacy Policy permits using prompts/outputs for model improvement; also, third-party reports conflict on whether Portal Free asks for Stripe verification, so do not rely on it without checking live.',
    evidence: 'Version-dependent',
    citationIds: ['S2', 'S19', 'S20', 'S23']
  },
  {
    term: 'Hermes Desktop',
    category: 'Core Architecture',
    definition:
      'The native Electron desktop GUI for Hermes Agent (`Hermes Agent.app` on macOS, MSIX on Windows 11 22H2+, AppImage on Linux).',
    whyItMatters:
      'On macOS, the official Desktop bundle requires Apple Silicon (`arm64`) and macOS 13 Ventura+. Intel Macs must use the CLI (`install.sh`), and on 8 GB MacBook Airs the CLI uses less RAM than Electron.',
    evidence: 'Verified',
    citationIds: ['S4', 'S5']
  },
  {
    term: 'kanban-video-orchestrator',
    category: 'Core Architecture',
    definition:
      'An MIT-licensed optional Hermes skill (`official/creative/kanban-video-orchestrator`) that decomposes a video brief into Kanban tasks across specialist profiles.',
    whyItMatters:
      'Official docs explicitly state it does NOT render video itself — actual editing and rendering must happen in external tools (such as FFmpeg, Shotcut, DaVinci Resolve Free, or Kdenlive).',
    evidence: 'Verified',
    citationIds: ['S17']
  }
];
