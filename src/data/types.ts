export type EvidenceLabel =
  | 'Verified'
  | 'Version-dependent'
  | 'Unverified'
  | 'Recommendation';

export type NavSectionId =
  | 'start-here'
  | 'install'
  | 'configure'
  | 'skills'
  | 'use-cases'
  | 'resources'
  | 'troubleshooting'
  | 'glossary-sources';

export type LearningPace = 'quick-start' | 'five-minutes' | 'deep-dive';

export interface SourceEntry {
  id: string;
  name: string;
  publisher: string;
  url: string;
  accessDate: string;
  evidenceStatus: EvidenceLabel;
  supportedClaims: string;
}

export interface CitedBlock {
  id: string;
  title: string;
  summary: string;
  evidence: EvidenceLabel;
  citationIds: string[];
  criticalWarning?: string;
  expandableDetail?: string;
  timeEstimate?: string;
  stopHereCue?: string;
}

export interface CommandSnippet {
  id: string;
  label: string;
  command: string;
  explanation: string;
  evidence: EvidenceLabel;
  versionNote?: string;
  citationIds: string[];
  platform: 'macOS (Apple Silicon)' | 'macOS (Intel)' | 'macOS / Linux / WSL2' | 'Windows' | 'Hermes CLI / Chat';
}

export interface SkillEntry {
  id: string;
  name: string;
  sourceType: 'Bundled native skill' | 'Official optional skill' | 'Portable reusable prompt';
  installPathOrCommand: string;
  version: string;
  license: string;
  platforms: string;
  maintenanceStatus: string;
  costProfile: string;
  trustLevel: string;
  purpose: string;
  permissionsRequired: string;
  expectedInput: string;
  expectedOutput: string;
  limitations: string;
  safeTestProcedure: string;
  evidence: EvidenceLabel;
  citationIds: string[];
  starterPromptOrCommand: string;
}

export interface UseCaseRecord {
  id: string;
  title: string;
  who_it_helps: string;
  problem: string;
  realistic_deliverable: string;
  qualified_business_value: string;
  monetization_route: string;
  zero_additional_spend_workflow: string;
  named_tools_and_prerequisites: string;
  hardware_and_setup_effort: string;
  free_use_commercial_license_privacy_rights_and_cost_caveats: string;
  limitations: string;
  hermes_status: string;
  numbered_workflow_or_diagram: string;
  human_approval_gates: string;
  quality_control_checklist: string;
  recovery_steps: string;
  copy_ready_starter_prompt: string;
  free_sample_project: string;
  local_pricing_research_method: string;
}

export interface UseCaseFilterMeta {
  id: string;
  roleCategory: 'Core Required: UGC' | 'Core Required: Video Workflow' | 'Content & Marketing' | 'Research & Ops' | 'Support & E-Commerce' | 'Personal Productivity';
  difficulty: 'Beginner' | 'Intermediate';
  setupEffort: 'Low (15–30 min)' | 'Medium (30–60 min)';
  businessValue: 'High Client Demand' | 'Time & Quality Multiplier' | 'Personal Efficiency';
  secondaryMonetizationEligible: boolean;
  citationIds: string[];
  estimatedTime: string;
}

export interface ResourceArtifact {
  id: string;
  title: string;
  category: 'Checklist' | 'Policy & Intake' | 'Config & Identity' | 'Portable Prompt';
  summary: string;
  evidence: EvidenceLabel;
  citationIds: string[];
  targetFileOrLocation: string;
  prerequisites: string;
  userReplacements: string;
  expectedResult: string;
  rollbackOrRemoval: string;
  securityImplications: string;
  costRisk: string;
  content: string;
  companionFile?: string;
}

export interface InteractiveChecklistGroup {
  id: string;
  title: string;
  description: string;
  sectionHint: NavSectionId;
  items: {
    id: string;
    label: string;
    detail: string;
    critical?: boolean;
  }[];
}

export interface TroubleshootingFlow {
  id: string;
  category:
    | 'Installation'
    | 'Provider Access & Quotas'
    | 'Permissions & Approvals'
    | 'Tools & Web Search'
    | 'Integrations & MCP'
    | 'Unexpected Results'
    | '8 GB RAM Resource Limits'
    | 'Unexpected Cost Exposure'
    | 'Suspected Unsafe Activity';
  symptom: string;
  likelyCauses: string[];
  safeDiagnosticSteps: string[];
  stopRevokeRestore: string;
  providerChangeFallback: string;
  evidence: EvidenceLabel;
  citationIds: string[];
}

export interface GlossaryEntry {
  term: string;
  category: 'Core Architecture' | 'Hermes Bots & Profiles' | 'Files & Memory' | 'Security & Limits' | 'Providers & Cost';
  definition: string;
  whyItMatters: string;
  evidence: EvidenceLabel;
  citationIds: string[];
}
