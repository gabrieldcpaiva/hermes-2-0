import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REQUIRED_USE_CASE_FIELDS = [
  'id',
  'title',
  'who_it_helps',
  'problem',
  'realistic_deliverable',
  'qualified_business_value',
  'monetization_route',
  'zero_additional_spend_workflow',
  'named_tools_and_prerequisites',
  'hardware_and_setup_effort',
  'free_use_commercial_license_privacy_rights_and_cost_caveats',
  'limitations',
  'hermes_status',
  'numbered_workflow_or_diagram',
  'human_approval_gates',
  'quality_control_checklist',
  'recovery_steps',
  'copy_ready_starter_prompt',
  'free_sample_project',
  'local_pricing_research_method'
];

const tmpDir = fs.mkdtempSync(path.join('/tmp', 'hermes-validate-'));

try {
  execFileSync(
    'npx',
    [
      'tsc',
      '--outDir',
      tmpDir,
      '--module',
      'esnext',
      '--target',
      'es2022',
      '--moduleResolution',
      'bundler',
      '--skipLibCheck',
      'src/data/citations.ts',
      'src/data/useCases.ts',
      'src/data/lessons.ts',
      'src/data/resources.ts',
      'src/data/glossary.ts'
    ],
    { stdio: 'pipe' }
  );
} catch (err) {
  console.error('TypeScript compile error during validation:', err.stderr?.toString() || err.message);
  process.exit(1);
}

// Create package.json with type: module in tmpDir so ESM imports work cleanly
fs.writeFileSync(path.join(tmpDir, 'package.json'), JSON.stringify({ type: 'module' }));

const { SOURCES } = await import(path.join(tmpDir, 'citations.js'));
const { USE_CASES, USE_CASE_FILTERS } = await import(path.join(tmpDir, 'useCases.js'));
const {
  START_HERE_BLOCKS,
  CONFIGURE_SAFELY_BLOCKS,
  INSTALL_COMMANDS,
  CURATED_SKILLS,
  TROUBLESHOOTING_FLOWS
} = await import(path.join(tmpDir, 'lessons.js'));
const { RESOURCE_ARTIFACTS } = await import(path.join(tmpDir, 'resources.js'));
const { GLOSSARY } = await import(path.join(tmpDir, 'glossary.js'));

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Exactly 10 distinct use cases
assert(USE_CASES.length === 10, `Expected exactly 10 use cases, found ${USE_CASES.length}`);

const seenIds = new Set();
const seenTitles = new Set();

for (const uc of USE_CASES) {
  assert(!seenIds.has(uc.id), `Duplicate use-case id: ${uc.id}`);
  assert(!seenTitles.has(uc.title), `Duplicate use-case title: ${uc.title}`);
  seenIds.add(uc.id);
  seenTitles.add(uc.title);

  const keys = Object.keys(uc);
  assert(
    keys.length === REQUIRED_USE_CASE_FIELDS.length,
    `Use case ${uc.id} has ${keys.length} fields; expected ${REQUIRED_USE_CASE_FIELDS.length}`
  );
  for (const field of REQUIRED_USE_CASE_FIELDS) {
    assert(
      Object.prototype.hasOwnProperty.call(uc, field),
      `Use case ${uc.id} missing required field: ${field}`
    );
    assert(
      typeof uc[field] === 'string' && uc[field].trim().length > 10,
      `Use case ${uc.id} field ${field} is empty or too short`
    );
  }
}

// 2. Secondary monetization routes >= 5
const secondaryCases = USE_CASES.slice(2);
assert(secondaryCases.length === 8, `Expected 8 secondary cases, got ${secondaryCases.length}`);
const monetizableSecondary = secondaryCases.filter(
  (c) => USE_CASE_FILTERS[c.id]?.secondaryMonetizationEligible === true
);
assert(
  monetizableSecondary.length >= 5,
  `Expected >= 5 secondary cases with ethical monetization routes, found ${monetizableSecondary.length}`
);

// 3. UGC case checks
const ugc = USE_CASES.find((c) => c.id === 'uc-01-ugc-concept-production');
assert(Boolean(ugc), 'Missing UGC case uc-01-ugc-concept-production');
if (ugc) {
  const ugcBlob = Object.values(ugc).join(' ').toLowerCase();
  for (const term of [
    'brief',
    'audience',
    'concept',
    'hook',
    'shot list',
    'script',
    'caption',
    'disclosure',
    'rights',
    'fake testimonial',
    'undisclosed',
    'impersonation'
  ]) {
    assert(ugcBlob.includes(term), `UGC case missing required element: ${term}`);
  }
}

// 4. Video workflow case checks
const vid = USE_CASES.find((c) => c.id === 'uc-02-video-editing-workflow');
assert(Boolean(vid), 'Missing Video workflow case uc-02-video-editing-workflow');
if (vid) {
  const vidBlob = Object.values(vid).join(' ').toLowerCase();
  for (const term of [
    'ingest',
    'organization',
    'edit brief',
    'rough-cut',
    'rough cut',
    'caption',
    'version',
    'export',
    'audio',
    'does not render',
    'shotcut'
  ]) {
    assert(vidBlob.includes(term), `Video workflow case missing required element: ${term}`);
  }
}

// 5. Citation ID integrity check
const validSourceIds = new Set(SOURCES.map((s) => s.id));
const checkCitations = (items, label) => {
  for (const item of items) {
    for (const cid of item.citationIds || []) {
      assert(validSourceIds.has(cid), `${label} (${item.id || item.term || item.name}) references unknown citation ${cid}`);
    }
  }
};
checkCitations(Object.values(USE_CASE_FILTERS), 'USE_CASE_FILTERS');
checkCitations(START_HERE_BLOCKS, 'START_HERE_BLOCKS');
checkCitations(CONFIGURE_SAFELY_BLOCKS, 'CONFIGURE_SAFELY_BLOCKS');
checkCitations(INSTALL_COMMANDS, 'INSTALL_COMMANDS');
checkCitations(CURATED_SKILLS, 'CURATED_SKILLS');
checkCitations(TROUBLESHOOTING_FLOWS, 'TROUBLESHOOTING_FLOWS');
checkCitations(RESOURCE_ARTIFACTS, 'RESOURCE_ARTIFACTS');
checkCitations(GLOSSARY, 'GLOSSARY');

// 6. Companion files existence check
for (const res of RESOURCE_ARTIFACTS) {
  if (res.companionFile) {
    assert(fs.existsSync(res.companionFile), `Missing companion file on disk: ${res.companionFile}`);
  }
}

fs.rmSync(tmpDir, { recursive: true, force: true });

if (errors.length > 0) {
  console.error('VALIDATION FAILED:');
  for (const e of errors) console.error(` - ${e}`);
  process.exit(1);
}

console.log(
  `VALIDATION PASSED: ${USE_CASES.length} use cases, 20/20 fields verified, ${monetizableSecondary.length}/8 secondary monetization routes, ${SOURCES.length} sources verified, all companion files present.`
);
