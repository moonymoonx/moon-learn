import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import snapshotData from './pstack-snapshot.json';

export type SkillGroupId =
  | 'understand'
  | 'build'
  | 'orchestrate'
  | 'verify'
  | 'review'
  | 'meta';

export type PlaybookGroupId = 'deliver' | 'investigate' | 'ship' | 'autonomous';

export type PrincipleGroupId = 'core' | 'architecture' | 'verification' | 'delegation' | 'meta';

export interface PstackCounts {
  totalSkills: number;
  workflowSkills: number;
  principles: number;
  playbooks: number;
  autoTriggerSkills: number;
  explicitOnlySkills: number;
  modeLines: number;
  rolesConfigured: number;
}

export interface PstackSkillEntry {
  id: string;
  group: SkillGroupId;
  groupLabel: string;
  description: string;
  lines: number;
  bytes: number;
  explicitOnly: boolean;
  examplePrompt: string;
  symptoms: string[];
  subdirs: string[];
}

export interface PstackPlaybookEntry {
  id: string;
  title: string;
  group: PlaybookGroupId;
  groupLabel: string;
  file: string;
  lines: number;
  bytes: number;
  triggerPhrase: string;
  summary: string;
}

export interface PstackPrincipleEntry {
  id: string;
  title: string;
  group: PrincipleGroupId;
  groupLabel: string;
  file: string;
  trigger: string;
  ruleSummary: string;
}

export interface PstackLayer {
  id: 'mode' | 'playbooks' | 'skills' | 'principles';
  label: string;
  title: string;
  analogy: string;
  summary: string;
  whatLivesHere: string[];
  whyItMatters: string;
  peekPath: string;
  peekWhy: string;
  peekCode: string;
}

export interface PstackModeLine {
  lineNumber: number;
  text: string;
}

export interface PstackXRayZone {
  id: string;
  label: string;
  startLine: number;
  endLine: number;
  summary: string;
  whyPotetoDoesIt: string;
  lessonForYourSkills: string;
}

export interface PstackModelRole {
  role: string;
  purpose: string;
  largeValue: string;
  isPanel: boolean;
  isCrossJudge?: boolean;
}

export interface PstackBudgetPreset {
  id: 'large' | 'medium' | 'small' | 'inherit';
  label: string;
  effortHeader: string;
  summary: string;
}

export interface PstackHarnessConfig {
  id: 'cursor' | 'claude' | 'other';
  label: string;
  filePath: string;
  includeFrontmatter: boolean;
  loadBehavior: string;
}

export interface PstackHarnessRow {
  tool: string;
  settingsPath: string;
  subagentCall: string;
  skillsFolder: string;
  askTool: string;
  asyncNote: string;
}

export interface PstackDrillOption {
  id: string;
  command: string;
  note: string;
}

export interface PstackDrill {
  id: string;
  scenario: string;
  answer: string;
  examplePrompt: string;
  options: PstackDrillOption[];
}

export interface PstackLesson {
  id: string;
  title: string;
  weakHabit: string;
  pstackHabit: string;
  peekPath: string;
  peekSummary: string;
  peekCode: string;
}

export interface PstackComposerPreset {
  id: string;
  label: string;
  defaultGoal: string;
  defaultCheck: string;
  routedPlaybook: string;
  routedSkills: string[];
  note: string;
}

export interface PstackRecoveryRow {
  symptom: string;
  fix: string;
  relatedSkill: string;
}

export interface PstackSnapshot {
  counts: PstackCounts;
  skills: PstackSkillEntry[];
  playbooks: PstackPlaybookEntry[];
  principles: PstackPrincipleEntry[];
  layers: PstackLayer[];
  modeLines: PstackModeLine[];
  xrayZones: PstackXRayZone[];
  modelRoles: PstackModelRole[];
  budgetPresets: PstackBudgetPreset[];
  harnessConfigs: PstackHarnessConfig[];
  harnessRows: PstackHarnessRow[];
  instinctDrills: PstackDrill[];
  lessons: PstackLesson[];
  composerPresets: PstackComposerPreset[];
  recoveryRows: PstackRecoveryRow[];
}

const SKILL_GROUP_LABELS: Record<SkillGroupId, string> = {
  understand: 'Understand',
  build: 'Build',
  orchestrate: 'Orchestrate',
  verify: 'Verify',
  review: 'Review',
  meta: 'Meta',
};

const PLAYBOOK_GROUP_LABELS: Record<PlaybookGroupId, string> = {
  deliver: 'Deliver',
  investigate: 'Investigate',
  ship: 'Ship & PR',
  autonomous: 'Autonomous',
};

const PRINCIPLE_GROUP_LABELS: Record<PrincipleGroupId, string> = {
  core: 'Core',
  architecture: 'Architecture',
  verification: 'Verification',
  delegation: 'Delegation',
  meta: 'Meta',
};

const SKILL_BLUEPRINTS: Record<
  string,
  { group: SkillGroupId; examplePrompt: string; symptoms: string[] }
> = {
  'poteto-mode': {
    group: 'orchestrate',
    examplePrompt: '/poteto-mode fix the retry race cleanly. repro first, then show passing test output.',
    symptoms: ['mode', 'playbook', 'worker', 'rigor', 'workflow'],
  },
  'poteto-help': {
    group: 'understand',
    examplePrompt: '/poteto-help which skill reviews a branch without making edits?',
    symptoms: ['help', 'menu', 'guide', 'pick skill', 'cost'],
  },
  'in-your-own-words': {
    group: 'understand',
    examplePrompt: '/in-your-own-words restate the checkout bug before touching code.',
    symptoms: ['restate', 'clarify', 'intent', 'misread', 'requirements'],
  },
  sharpen: {
    group: 'understand',
    examplePrompt: '/sharpen add caching to our search endpoint',
    symptoms: ['rewrite prompt', 'deeper', 'spec', 'prompting'],
  },
  reframe: {
    group: 'understand',
    examplePrompt: '/reframe we are building a local sync queue for offline edits',
    symptoms: ['terminology', 'vocabulary', 'domain terms', 'research'],
  },
  how: {
    group: 'understand',
    examplePrompt: '/how does the session store persist across tab reloads?',
    symptoms: ['architecture', 'walkthrough', 'placement', 'ownership'],
  },
  why: {
    group: 'understand',
    examplePrompt: '/why does checkout hold a 15 second lock instead of optimistic writes?',
    symptoms: ['rationale', 'history', 'tradeoff', 'reason'],
  },
  teach: {
    group: 'understand',
    examplePrompt: '/teach me how the batch queue handles backpressure and why you chose it.',
    symptoms: ['explain', 'walkthrough', 'mental model', 'onboarding'],
  },
  recall: {
    group: 'understand',
    examplePrompt: '/recall my work on webhook retries from this week',
    symptoms: ['history', 'previous chat', 'transcript', 'resume'],
  },
  ketchup: {
    group: 'understand',
    examplePrompt: '/ketchup catch me up on what changed since my last reply.',
    symptoms: ['summary', 'catch up', 'visuals', 'waiting calls'],
  },
  'ketchup-video': {
    group: 'understand',
    examplePrompt: '/ketchup-video summarize this refactor in a short slide video',
    symptoms: ['video', 'slides', 'subtitles', 'walkthrough'],
  },
  architect: {
    group: 'build',
    examplePrompt: '/architect design the storage boundary before writing handlers.',
    symptoms: ['types', 'signatures', 'module boundary', 'design'],
  },
  arena: {
    group: 'orchestrate',
    examplePrompt: '/arena propose 3 approaches for migrating the job queue and pick the cleanest base.',
    symptoms: ['candidates', 'bakeoff', 'compete', 'cross-judge', 'graft'],
  },
  swarm: {
    group: 'orchestrate',
    examplePrompt: '/swarm run the typecheck script across all workspace packages, one worker each.',
    symptoms: ['parallel', 'fan-out', 'race', 'slices', 'workers'],
  },
  figure: { group: 'orchestrate', examplePrompt: '/figure-it-out', symptoms: [] },
  'figure-it-out': {
    group: 'orchestrate',
    examplePrompt: '/figure-it-out migrate every API caller from v1 auth to v2 tokens with zero behavior drift.',
    symptoms: ['migration', 'large change', 'ambitious', 'audit trail'],
  },
  tdd: {
    group: 'build',
    examplePrompt: '/tdd write a failing regression test for empty tax calculation first, then fix it.',
    symptoms: ['test first', 'failing test', 'regression', 'unit test'],
  },
  'typescript-best-practices': {
    group: 'build',
    examplePrompt: '/typescript-best-practices tighten the union types in src/api/orders.ts',
    symptoms: ['ts', 'tsx', 'discriminated union', 'strict types'],
  },
  'make-bot-ui': {
    group: 'build',
    examplePrompt: '/make-bot-ui build a control panel page wired to a Grok bot webhook.',
    symptoms: ['webhook', 'grok bot', 'ui page', 'tailscale'],
  },
  interrogate: {
    group: 'review',
    examplePrompt: '/interrogate the current branch skeptically. Prove every finding with a real command.',
    symptoms: ['adversarial review', 'blind spots', 'break this', 'stress test'],
  },
  'blast-radius': {
    group: 'review',
    examplePrompt: '/blast-radius check what callers break outside this diff before merging.',
    symptoms: ['downstream', 'callers', 'safety', 'side effects'],
  },
  'no-comments': {
    group: 'review',
    examplePrompt: '/no-comments audit the branch diff and cut redundant comments before PR review.',
    symptoms: ['comments', 'comment sicko', 'dead comments', 'cleanup'],
  },
  unslop: {
    group: 'review',
    examplePrompt: '/unslop tighten the prose in README.md and remove AI filler.',
    symptoms: ['prose', 'ai tells', 'em dash', 'writing', 'copy'],
  },
  'technical-writing': {
    group: 'review',
    examplePrompt: '/technical-writing edit docs/architecture.md to Diataxis clarity standards.',
    symptoms: ['docs', 'rfc', 'pr description', 'commit message'],
  },
  bro: {
    group: 'understand',
    examplePrompt: '/bro explain that last answer in plain language.',
    symptoms: ['plain english', 'jargon', 'restate'],
  },
  'create-verification-skill': {
    group: 'verify',
    examplePrompt: '/create-verification-skill build a reusable check script and feature map for this app.',
    symptoms: ['e2e', 'verify app', 'feature map', 'browser harness'],
  },
  'maintain-verification-skill': {
    group: 'verify',
    examplePrompt: '/maintain-verification-skill update our verification feature map for the new billing flow.',
    symptoms: ['stale verification', 'drift', 'update checks'],
  },
  'create-formal-verification-skill': {
    group: 'verify',
    examplePrompt: '/create-formal-verification-skill model the lease renewal protocol with TLA+ or Lean 4.',
    symptoms: ['tla+', 'lean 4', 'race condition', 'invariant', 'formal proof'],
  },
  'maintain-formal-verification-skill': {
    group: 'verify',
    examplePrompt: '/maintain-formal-verification-skill re-sync the TLA+ spec after the queue refactor.',
    symptoms: ['spec drift', 'formal proof', 'tla+', 'lean'],
  },
  statechart: {
    group: 'verify',
    examplePrompt: '/statechart specs/Queue.tla --view specs/queue.view.mjs',
    symptoms: ['mermaid', 'diagram', 'tlc', 'lean proof', 'counterexample'],
  },
  'benchmark-checklist': {
    group: 'verify',
    examplePrompt: '/benchmark-checklist audit our JSON parser speedup claim before posting numbers.',
    symptoms: ['performance', 'latency', 'throughput', 'eval numbers'],
  },
  'show-me-your-work': {
    group: 'verify',
    examplePrompt: '/show-me-your-work summarize decisions.tsv from last night and list open calls.',
    symptoms: ['decision log', 'tsv', 'audit trail', 'unattended'],
  },
  'setup-pstack': {
    group: 'meta',
    examplePrompt: '/setup-pstack set medium reasoning budget and map panel seats.',
    symptoms: ['models', 'budget', 'config', 'cost', 'roles'],
  },
  'automate-me': {
    group: 'meta',
    examplePrompt: '/automate-me build my personal mode skill from recent coding transcripts.',
    symptoms: ['personal skill', 'habits', 'custom mode', 'workflow'],
  },
  reflect: {
    group: 'meta',
    examplePrompt: '/reflect capture durable lessons from this task as skill edits.',
    symptoms: ['postmortem', 'learnings', 'skill improvement'],
  },
  correct: {
    group: 'meta',
    examplePrompt: '/correct find recurring mistakes in this repo and enforce them with types or lints.',
    symptoms: ['repeating mistakes', 'guardrails', 'lint', 'type safety'],
  },
  'no-prose': {
    group: 'meta',
    examplePrompt: '/no-prose audit CLAUDE.md and replace enforceable prose rules with code checks.',
    symptoms: ['bloat', 'ablation', 'shrink rules', 'agents.md'],
  },
};

const PLAYBOOK_BLUEPRINTS: Record<
  string,
  { group: PlaybookGroupId; triggerPhrase: string; summary: string }
> = {
  'authoring-a-skill': {
    group: 'deliver',
    triggerPhrase: 'write a skill for <workflow>',
    summary: 'Author or update a skill with clear triggers, small examples, and blind behavioral evals.',
  },
  'autonomous-run': {
    group: 'autonomous',
    triggerPhrase: 'run autonomously until <check>',
    summary: 'Loop toward an executable pass or fail predicate inside a fresh branch without stalling.',
  },
  'autopilot-full': {
    group: 'autonomous',
    triggerPhrase: 'full autopilot on this queue',
    summary: 'Execute an independent work queue end to end, opening, verifying, and landing green PRs.',
  },
  'autopilot-stack': {
    group: 'autonomous',
    triggerPhrase: 'autopilot these changes, do not merge',
    summary: 'Build a stacked PR sequence to green CI and stop cleanly for human merge approval.',
  },
  babysit: {
    group: 'ship',
    triggerPhrase: 'babysit this pr',
    summary: 'Watch CI checks and review comments, triage failures, fix real bugs, and stop when merge-ready.',
  },
  'bug-fix': {
    group: 'deliver',
    triggerPhrase: 'repro first, then fix',
    summary: 'Reproduce the failure on base first, find the root cause, write a regression test, and prove the fix.',
  },
  eval: {
    group: 'investigate',
    triggerPhrase: 'run the eval playbook',
    summary: 'Compare agent rule or skill variants with isolated replicates and blinded grading before shipping.',
  },
  feature: {
    group: 'deliver',
    triggerPhrase: 'add <feature> and verify',
    summary: 'Shape types with architect, checkpoint concurrency, delegate implementation, and verify on the real surface.',
  },
  hillclimb: {
    group: 'deliver',
    triggerPhrase: 'optimize metric until target',
    summary: 'Establish an honest repeatable baseline metric, test one hypothesis per change, and verify net wins.',
  },
  investigation: {
    group: 'investigate',
    triggerPhrase: 'investigate why <symptom>',
    summary: 'Gather evidence and rank hypotheses with zero code edits before jumping to a fix.',
  },
  'multi-phase-plan': {
    group: 'deliver',
    triggerPhrase: 'turn this design into a plan',
    summary: 'Break large cross-cutting work into ordered verifiable PR phases without starting premature code edits.',
  },
  'opening-a-pr': {
    group: 'ship',
    triggerPhrase: 'open the pr',
    summary: 'Clean commits and prose, format structured Why/Scope/Verification sections, and open ready for review.',
  },
  'pause-safely': {
    group: 'autonomous',
    triggerPhrase: 'pause safely',
    summary: 'Commit WIP cleanly or stash state, record exact resume instructions, and leave zero orphan processes.',
  },
  'perf-issue': {
    group: 'deliver',
    triggerPhrase: '<op> takes <time>, speed it up',
    summary: 'Measure before touching code, profile the real bottleneck, optimize the cause, and prove before/after numbers.',
  },
  prototype: {
    group: 'investigate',
    triggerPhrase: 'prototype options to compare',
    summary: 'Settle contested UX or architecture questions by building runnable disposable spikes first.',
  },
  refactoring: {
    group: 'deliver',
    triggerPhrase: 'refactor with zero behavior change',
    summary: 'Snapshot current observable behavior first, reshape boundaries cleanly, and prove identical outputs.',
  },
  'runtime-forensics': {
    group: 'investigate',
    triggerPhrase: 'diagnose production failure',
    summary: 'Collect runtime logs, environment state, and exact stack frames to pinpoint failures in live systems.',
  },
  'session-pickup': {
    group: 'ship',
    triggerPhrase: 'take over this branch',
    summary: 'Read the prior log and git state, keep verified finished work, and continue cleanly without redoing steps.',
  },
  shipping: {
    group: 'ship',
    triggerPhrase: 'land the stack',
    summary: 'Verify CI green, resolve review threads, check blast radius, and land stacked PRs cleanly.',
  },
  'trace-forensics': {
    group: 'investigate',
    triggerPhrase: 'trace slow execution',
    summary: 'Inspect distributed spans or execution traces to locate exact latency spikes and contention points.',
  },
  'visual-parity': {
    group: 'deliver',
    triggerPhrase: 'match reference screenshot',
    summary: 'Capture pixel comparisons across viewports and iterate until UI diffs match the visual spec.',
  },
  'worktree-cleanup': {
    group: 'ship',
    triggerPhrase: 'clean up old worktrees',
    summary: 'Prune stale worker worktrees and temporary simulator state safely without losing uncommitted work.',
  },
};

const PRINCIPLE_GROUPS: Record<string, PrincipleGroupId> = {
  'principle-laziness-protocol': 'core',
  'principle-foundational-thinking': 'core',
  'principle-redesign-from-first-principles': 'core',
  'principle-attack-the-premise': 'core',
  'principle-subtract-before-you-add': 'core',
  'principle-minimize-reader-load': 'core',
  'principle-outcome-oriented-execution': 'core',
  'principle-experience-first': 'core',
  'principle-exhaust-the-design-space': 'core',
  'principle-build-the-lever': 'core',
  'principle-model-the-domain': 'architecture',
  'principle-boundary-discipline': 'architecture',
  'principle-type-system-discipline': 'architecture',
  'principle-make-operations-idempotent': 'architecture',
  'principle-migrate-callers-then-delete-legacy-apis': 'architecture',
  'principle-separate-before-serializing-shared-state': 'architecture',
  'principle-prove-it-works': 'verification',
  'principle-fix-root-causes': 'verification',
  'principle-sequence-verifiable-units': 'verification',
  'principle-test-behavior-not-implementation': 'verification',
  'principle-explain-the-number': 'verification',
  'principle-guard-the-context-window': 'delegation',
  'principle-never-block-on-the-human': 'delegation',
  'principle-encode-lessons-in-structure': 'meta',
};

function resolvePstackSkillsDir(explicitDir?: string): string {
  const homeDir = process.env.HOME || '/home/antigravity';
  const candidates = [
    explicitDir,
    process.env.PSTACK_SKILLS_DIR,
    path.join(homeDir, '.agents/skills'),
  ].filter((c): c is string => Boolean(c));

  for (const candidate of candidates) {
    if (existsSync(path.join(candidate, 'poteto-mode/SKILL.md'))) {
      return candidate;
    }
  }
  throw new Error('Could not locate poteto pstack skills directory.');
}

function unquote(val: string): string {
  const trimmed = val.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"');
  }
  return trimmed;
}

function parseSkillFrontmatter(raw: string): {
  description: string;
  explicitOnly: boolean;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { description: '', explicitOnly: false, body: normalized };
  }
  const fmLines = match[1].split('\n');
  let description = '';
  let explicitOnly = false;

  for (let i = 0; i < fmLines.length; i += 1) {
    const line = fmLines[i];
    if (line.startsWith('disable-model-invocation:')) {
      explicitOnly = line.split(':')[1]?.trim() === 'true';
    } else if (line.startsWith('description:')) {
      const rest = line.slice('description:'.length).trim();
      if (rest === '>-' || rest === '|' || rest === '>') {
        const blockLines: string[] = [];
        for (let j = i + 1; j < fmLines.length; j += 1) {
          if (/^\s+/.test(fmLines[j])) {
            blockLines.push(fmLines[j].trim());
            i = j;
          } else {
            break;
          }
        }
        description = blockLines.join(' ');
      } else {
        description = unquote(rest);
      }
    }
  }

  return { description, explicitOnly, body: match[2].trim() };
}

function cleanText(text: string): string {
  return text
    .replace(/[—–]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function takeLines(filePath: string, start: number, end: number): string {
  const raw = readFileSync(filePath, 'utf8').trimEnd();
  return raw
    .split('\n')
    .slice(start - 1, end)
    .join('\n');
}

function extractFirstParagraph(body: string): string {
  const lines = body.split('\n');
  const buf: string[] = [];
  let started = false;
  for (const line of lines) {
    const t = line.trim();
    if (!started) {
      if (!t || t.startsWith('#')) continue;
      started = true;
      buf.push(t);
    } else {
      if (!t || t.startsWith('#') || t.startsWith('-')) break;
      buf.push(t);
    }
  }
  return cleanText(buf.join(' '));
}

export function buildLivePstackSnapshot(explicitSkillsDir?: string): PstackSnapshot {
  const skillsDir = resolvePstackSkillsDir(explicitSkillsDir);
  const dirs = readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== 'find-skills')
    .map((d) => d.name)
    .filter((name) => existsSync(path.join(skillsDir, name, 'SKILL.md')))
    .sort();

  const skills: PstackSkillEntry[] = [];
  const principles: PstackPrincipleEntry[] = [];

  for (const id of dirs) {
    const skillPath = path.join(skillsDir, id, 'SKILL.md');
    const raw = readFileSync(skillPath, 'utf8');
    const lines = raw.split('\n').length;
    const bytes = statSync(skillPath).size;
    const parsed = parseSkillFrontmatter(raw);

    if (id.startsWith('principle-')) {
      const heading =
        parsed.body.match(/^#\s+(.+)$/m)?.[1]?.trim() ||
        id.replace(/^principle-/, '').replace(/-/g, ' ');
      const group = PRINCIPLE_GROUPS[id] ?? 'core';
      principles.push({
        id,
        title: heading,
        group,
        groupLabel: PRINCIPLE_GROUP_LABELS[group],
        file: `${id}/SKILL.md`,
        trigger: cleanText(parsed.description),
        ruleSummary: extractFirstParagraph(parsed.body),
      });
    } else {
      const bp = SKILL_BLUEPRINTS[id] ?? {
        group: 'meta' as SkillGroupId,
        examplePrompt: `/${id}`,
        symptoms: [],
      };
      const subdirs = readdirSync(path.join(skillsDir, id), { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();
      skills.push({
        id,
        group: bp.group,
        groupLabel: SKILL_GROUP_LABELS[bp.group],
        description: cleanText(parsed.description),
        lines,
        bytes,
        explicitOnly: parsed.explicitOnly,
        examplePrompt: bp.examplePrompt,
        symptoms: bp.symptoms,
        subdirs,
      });
    }
  }

  const playbooksDir = path.join(skillsDir, 'poteto-mode', 'playbooks');
  const playbookFiles = readdirSync(playbooksDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const playbooks: PstackPlaybookEntry[] = playbookFiles.map((fileName) => {
    const id = fileName.replace(/\.md$/, '');
    const fullPath = path.join(playbooksDir, fileName);
    const raw = readFileSync(fullPath, 'utf8');
    const heading =
      raw
        .split('\n')
        .find((l) => l.startsWith('#'))
        ?.replace(/^#+\s*/, '')
        .trim() || id;
    const bp = PLAYBOOK_BLUEPRINTS[id] ?? {
      group: 'deliver' as PlaybookGroupId,
      triggerPhrase: id.replace(/-/g, ' '),
      summary: extractFirstParagraph(raw),
    };
    return {
      id,
      title: heading,
      group: bp.group,
      groupLabel: PLAYBOOK_GROUP_LABELS[bp.group],
      file: `poteto-mode/playbooks/${fileName}`,
      lines: raw.split('\n').length,
      bytes: statSync(fullPath).size,
      triggerPhrase: bp.triggerPhrase,
      summary: bp.summary,
    };
  });

  const potetoModePath = path.join(skillsDir, 'poteto-mode', 'SKILL.md');
  const modeRaw = readFileSync(potetoModePath, 'utf8').trimEnd();
  const modeLines: PstackModeLine[] = modeRaw.split('\n').map((text, index) => ({
    lineNumber: index + 1,
    text,
  }));

  const autoTriggerSkills =
    skills.filter((s) => !s.explicitOnly).length;
  const explicitOnlySkills = dirs.length - autoTriggerSkills;

  const xrayZones: PstackXRayZone[] = [
    {
      id: 'frontmatter',
      label: 'Frontmatter, lines 1 to 12',
      startLine: 1,
      endLine: 12,
      summary:
        'Locks poteto-mode behind explicit invocation (disable-model-invocation: true) so it never hijacks casual turns unless you type /poteto-mode or toggle Custom Mode.',
      whyPotetoDoesIt:
        'Running multi-agent rigor on quick one-line questions wastes tokens. Explicit opt-in keeps casual chats fast.',
      lessonForYourSkills:
        'Put disable-model-invocation: true on heavy workflow skills so they run only when explicitly called.',
    },
    {
      id: 'non-negotiables',
      label: 'Non-negotiables, lines 13 to 30',
      startLine: 13,
      endLine: 30,
      summary:
        'Sets the non-negotiable routing rules: restate the user goal first, inject worker.md line 1 into every subagent brief, model data before coding, and unslop all prose.',
      whyPotetoDoesIt:
        'Subagents start with blank context and never inherit slash-command rules automatically, so worker.md must travel on line 1.',
      lessonForYourSkills:
        'If your workflow spawns subagents, write a short worker kickoff contract instead of hoping subagents follow parent rules.',
    },
    {
      id: 'principles',
      label: 'Principles index, lines 31 to 73',
      startLine: 31,
      endLine: 73,
      summary:
        'Indexes 24 situational principle skills across Core, Architecture, Verification, Delegation, and Meta. Agents must read the leaf SKILL.md before citing a principle.',
      whyPotetoDoesIt:
        'Keeps the entrypoint concise while making deep decision rules verifiable. Citing unread rules is blocked.',
      lessonForYourSkills:
        'Index named principles with concrete trigger conditions instead of repeating long philosophy essays at the top.',
    },
    {
      id: 'autonomy',
      label: 'Autonomy & candor, lines 74 to 83',
      startLine: 74,
      endLine: 83,
      summary:
        'Proceeds without blocking on reversible work, pauses on destructive or public actions, and requires honest technical pushback when a premise looks weak.',
      whyPotetoDoesIt:
        'Prevents needless confirmation prompts on reversible code edits while gating deploys, deletions, and shared-branch force pushes.',
      lessonForYourSkills:
        'Draw a crisp binary line between reversible edits (proceed) and irreversible mutations (ask first).',
    },
    {
      id: 'subagents',
      label: 'Models & subagents, lines 84 to 101',
      startLine: 84,
      endLine: 101,
      summary:
        'Sets per-role model defaults, reads user overrides written by /setup-pstack, and spawns fresh isolated subagents by default instead of polluting prior context.',
      whyPotetoDoesIt:
        'Different roles trade cost against reasoning depth. A routine swarm worker needs less reasoning than an adversarial reviewer or cross-judge.',
      lessonForYourSkills:
        'Isolate subagent roles cleanly and keep model configuration in one per-user settings file.',
    },
    {
      id: 'harness',
      label: 'Harness map & playbooks, lines 102 to 123',
      startLine: 102,
      endLine: 123,
      summary:
        'Maps Cursor constructs (Task, AskQuestion, cloud agents, transcript folders) to Claude Code, Codex, OpenCode, Pi, and Antigravity, then lists all 22 playbooks.',
      whyPotetoDoesIt:
        'Lets one portable skill folder execute reliably across six coding harnesses without duplicating instructions.',
      lessonForYourSkills:
        'Keep portable core instructions first, then publish one translation table for tool-specific APIs.',
    },
  ];

  const layers: PstackLayer[] = [
    {
      id: 'mode',
      label: 'Layer 1: Mode',
      title: 'Explicit orchestrator router',
      analogy:
        'Like an engineering lead who enters the room when called, restates the ticket in plain words, picks a checklist, and delegates implementation instead of hoarding every edit.',
      summary: `${modeLines.length} lines in poteto-mode/SKILL.md act as the session operating system: routing tasks to playbooks, enforcing prose rules, and injecting worker.md into spawned subagents.`,
      whatLivesHere: [
        `poteto-mode/SKILL.md (${modeLines.length}-line mode router)`,
        'poteto-mode/worker.md (12-line subagent kickoff contract)',
        'poteto-mode/references/bugbot-triage.md and scripts/',
      ],
      whyItMatters:
        'Pasting every debugging rule, PR workflow, and model setting into one prompt balloons context. poteto-mode stays tiny and pulls leaf files only when triggered.',
      peekPath: 'poteto-mode/worker.md',
      peekWhy:
        'Subagents do not inherit slash-command skills, so poteto-mode passes this 12-line operator contract on line 1 of every delegated prompt.',
      peekCode: takeLines(path.join(skillsDir, 'poteto-mode', 'worker.md'), 1, 12),
    },
    {
      id: 'playbooks',
      label: 'Layer 2: Playbooks',
      title: '22 task-specific execution checklists',
      analogy:
        'A kitchen station SOP binder: bug fixes start with reproduction, features start with architecture, refactors start by snapshotting unchanged behavior.',
      summary: `${playbooks.length} compact Markdown playbooks match your prompt (Bug fix, Feature, Investigation, Babysit, Shipping) and copy their ordered steps straight into the todo list.`,
      whatLivesHere: [
        `${playbooks.length} playbook files under poteto-mode/playbooks/*.md`,
        'Throughput checkpoints to plan blocking steps vs parallel workers',
        'Explicit proof gates before declaring any phase finished',
      ],
      whyItMatters:
        'When users hand-write steps in a prompt, steps get skipped under pressure. Task matching ensures every bug reproduces first and every perf edit measures before/after.',
      peekPath: 'poteto-mode/playbooks/feature.md',
      peekWhy:
        'The Feature playbook puts architecture and concurrency checkpoints upfront, delegates implementation for review separation, and requires real-surface verification.',
      peekCode: takeLines(path.join(skillsDir, 'poteto-mode', 'playbooks', 'feature.md'), 1, 22),
    },
    {
      id: 'skills',
      label: 'Layer 3: Skills & Panels',
      title: `${skills.length} specialized slash skills and multi-model panels`,
      analogy:
        'Specialist consultants you call only when needed: an adversary to attack the diff (/interrogate), a parallel race of 3 models (/arena), or a formal verifier (/statechart).',
      summary: `${skills.length - 1} explicitly invoked workflow skills plus setup-pstack (the only auto-triggering configurator). Heavy tasks fan out across isolated worktrees or multi-vendor judges.`,
      whatLivesHere: [
        '/arena (parallel N candidates + cross-vendor judge + graft)',
        '/interrogate (adversarial review where only proven failures survive)',
        '/swarm, /no-prose, /create-verification-skill, /statechart',
      ],
      whyItMatters:
        'One single model checking its own code misses its own blind spots. Separating generator, adversary, and verifier across models exposes bugs earlier.',
      peekPath: 'arena/SKILL.md',
      peekWhy:
        'Arena enforces worktree isolation, rubric scoring criteria before reading code, cross-vendor judging, and hand-folded grafts.',
      peekCode: takeLines(path.join(skillsDir, 'arena', 'SKILL.md'), 1, 32),
    },
    {
      id: 'principles',
      label: 'Layer 4: Principles',
      title: `${principles.length} situational engineering principles`,
      analogy:
        'Pocket engineering maxims indexed by exact trigger condition ("before you trust a measured number", "when two fixes with one premise fail").',
      summary: `${principles.length} standalone principle-* leaf skills stay out of context at rest. Agents open only the principles triggered by the decision at hand and cite how each changed the design.`,
      whatLivesHere: [
        '10 Core principles (Laziness Protocol, Build the Lever, Attack the Premise)',
        '6 Architecture & 5 Verification principles (Model the Domain, Prove It Works)',
        '2 Delegation + 1 Meta principle (Guard Context Window, Encode in Structure)',
      ],
      whyItMatters:
        'Requiring the agent to read a leaf file before citing it stops performative buzzword drops and ties principles to concrete diff decisions.',
      peekPath: 'principle-prove-it-works/SKILL.md',
      peekWhy:
        'Notice the strict ban on proxies like "it compiles" or file mtimes in favor of direct observable output.',
      peekCode: takeLines(path.join(skillsDir, 'principle-prove-it-works', 'SKILL.md'), 1, 12),
    },
  ];

  const modelRoles: PstackModelRole[] = [
    { role: 'feature, refactoring', purpose: 'Main feature and refactor subagents', largeValue: 'claude-opus-5-5-xhigh-fast', isPanel: false },
    { role: 'bug-fix', purpose: 'Root-cause reproduction and fix workers', largeValue: 'claude-opus-5-5-xhigh-fast', isPanel: false },
    { role: 'perf-issue', purpose: 'Profiling and latency investigation', largeValue: 'claude-opus-5-5-xhigh-fast', isPanel: false },
    { role: 'hillclimb', purpose: 'Iterative benchmark optimization workers', largeValue: 'claude-opus-5-5-xhigh-fast', isPanel: false },
    { role: 'judgment and prose', purpose: 'Docs, technical writing, and unslop edits', largeValue: 'claude-opus-5-5-xhigh-fast', isPanel: false },
    {
      role: 'arena runners',
      purpose: 'Parallel diverse design candidates (1 subagent per entry)',
      largeValue: 'claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh',
      isPanel: true,
    },
    {
      role: 'arena cross-judge pool',
      purpose: 'Preferred non-parent-vendor judge candidate pool',
      largeValue: 'claude-opus-5-5-high-fast, gemini-4-neon-xhigh',
      isPanel: true,
      isCrossJudge: true,
    },
    { role: 'swarm workers', purpose: 'Parallel slices, checks, and verification runs', largeValue: 'claude-opus-5-5-high-fast', isPanel: false },
    {
      role: 'interrogate reviewers',
      purpose: 'Adversarial bug hunters (1 reviewer per entry)',
      largeValue: 'claude-fable-5-2-high, claude-opus-5-5-high-fast, gemini-4-neon-xhigh',
      isPanel: true,
    },
  ];

  const budgetPresets: PstackBudgetPreset[] = [
    {
      id: 'large',
      label: 'Large (xhigh)',
      effortHeader: '# budget: large (xhigh)',
      summary: 'Matches skill defaults: maximum reasoning on code roles (xhigh), high on swarm/panel Claude seats, xhigh on Gemini Neon.',
    },
    {
      id: 'medium',
      label: 'Medium (high)',
      effortHeader: '# budget: medium (high)',
      summary: 'Steps every model effort token down one rung: Opus/Fable code seats drop to high, swarm drops to medium, Gemini panel drops to high.',
    },
    {
      id: 'small',
      label: 'Small (medium)',
      effortHeader: '# budget: small (medium)',
      summary: 'Steps every effort token down two rungs for faster, lower-cost exploration across subagents.',
    },
    {
      id: 'inherit',
      label: 'Inherit parent',
      effortHeader: '# budget: inherit-parent',
      summary: 'Omit subagent model overrides so spawned workers inherit whichever chat model you currently have selected.',
    },
  ];

  const harnessConfigs: PstackHarnessConfig[] = [
    {
      id: 'cursor',
      label: 'Cursor',
      filePath: '~/.cursor/rules/pstack-models.mdc',
      includeFrontmatter: true,
      loadBehavior: 'Includes alwaysApply: true frontmatter so Cursor loads model choices into every new chat automatically.',
    },
    {
      id: 'claude',
      label: 'Claude Code',
      filePath: '~/.claude/rules/pstack-models.md',
      includeFrontmatter: false,
      loadBehavior: 'Starts directly at the # comments header. Claude Code loads every Markdown file under ~/.claude/rules/ automatically.',
    },
    {
      id: 'other',
      label: 'Codex / Antigravity / Others',
      filePath: '~/.agents/pstack-models.md',
      includeFrontmatter: false,
      loadBehavior: 'Shared universal path read explicitly at task start by pstack skills across Codex, Pi, OpenCode, and Antigravity.',
    },
  ];

  const harnessRows: PstackHarnessRow[] = [
    {
      tool: 'Cursor',
      settingsPath: '~/.cursor/rules/pstack-models.mdc',
      subagentCall: 'Task (poteto-agent / generalPurpose)',
      skillsFolder: '.cursor/skills/',
      askTool: 'AskQuestion',
      asyncNote: 'Supports Custom Modes (Option+Enter), /loop, and cloud agents.',
    },
    {
      tool: 'Claude Code',
      settingsPath: '~/.claude/rules/pstack-models.md',
      subagentCall: 'Agent (general-purpose + effort)',
      skillsFolder: '.claude/skills/',
      askTool: 'AskUserQuestion',
      asyncNote: 'Built-in /loop support; Cursor-only checks (Bugbot) skipped with a note.',
    },
    {
      tool: 'Codex CLI',
      settingsPath: '~/.agents/pstack-models.md',
      subagentCall: 'spawn_agent (local worktree)',
      skillsFolder: '.agents/skills/',
      askTool: 'Numbered chat options',
      asyncNote: 'Cloud workers mapped to local isolated worktrees.',
    },
    {
      tool: 'OpenCode',
      settingsPath: '~/.agents/pstack-models.md',
      subagentCall: 'task (subagent_type: general)',
      skillsFolder: '.agents/skills/',
      askTool: 'question',
      asyncNote: 'Checks opencode models during /setup-pstack detection.',
    },
    {
      tool: 'Antigravity',
      settingsPath: '~/.agents/pstack-models.md',
      subagentCall: 'invoke_subagent (self / research)',
      skillsFolder: '.agents/skills/',
      askTool: 'ask_question',
      asyncNote: 'Scheduled loops use create_trigger; maps paths in docs/harness/antigravity.md.',
    },
    {
      tool: 'Pi',
      settingsPath: '~/.agents/pstack-models.md',
      subagentCall: 'Sequential passes in thread',
      skillsFolder: '.pi/skills/',
      askTool: 'Numbered chat options',
      asyncNote: 'Detects models via pi --list-models; runs delegated steps sequentially without subagents.',
    },
  ];

  const instinctDrills: PstackDrill[] = [
    {
      id: 'parallel-vs-review',
      scenario:
        'You are torn between two architectural designs for a job scheduler and want multiple models to build competing spikes so you can combine the cleanest ideas.',
      answer: 'arena',
      examplePrompt: '/arena propose 3 job scheduler designs, score on reliability and diff size, and graft the winner.',
      options: [
        {
          id: 'arena',
          command: '/arena',
          note: 'Correct. Arena spawns parallel candidates on the same brief, scores against your rubric with a cross-vendor judge, and grafts winning ideas into the base.',
        },
        {
          id: 'swarm',
          command: '/swarm',
          note: 'Wrong fit. Swarm splits N independent work slices across workers or races identical briefs for one report rather than synthesizing candidate designs.',
        },
        {
          id: 'interrogate',
          command: '/interrogate',
          note: 'Wrong stage. Interrogate attacks an existing diff or design with adversarial proof runs rather than generating competing implementations.',
        },
      ],
    },
    {
      id: 'understand-vs-radius',
      scenario:
        'You changed the return shape of a shared helper in a monorepo and want to verify whether external packages or background workers break outside your diff before merging.',
      answer: 'blast-radius',
      examplePrompt: '/blast-radius trace all callers of parseSessionToken across sibling packages.',
      options: [
        {
          id: 'blast-radius',
          command: '/blast-radius',
          note: 'Correct. Blast-radius specifically traces downstream breakage outside the diff and proves the invariant that keeps callers safe.',
        },
        {
          id: 'how',
          command: '/how',
          note: 'Partial help only. How explains subsystem mechanics and ownership for onboarding rather than auditing breakage caused by your diff.',
        },
        {
          id: 'why',
          command: '/why',
          note: 'Wrong question. Why uncovers historical rationale and tradeoffs behind existing code.',
        },
      ],
    },
    {
      id: 'rules-vs-ablation',
      scenario:
        'Your AGENTS.md and CLAUDE.md files grew to 900 lines of prose reminders that models ignore, and you want enforceable rules turned into lints and useless text pruned by eval.',
      answer: 'no-prose',
      examplePrompt: '/no-prose audit CLAUDE.md and convert enforceable style checks into lint scripts.',
      options: [
        {
          id: 'no-prose',
          command: '/no-prose',
          note: 'Correct. No-prose classifies every doc claim, converts enforceable checks into code or lints, and prunes surviving text using blinded ablation evals.',
        },
        {
          id: 'correct',
          command: '/correct',
          note: 'Close neighbor. Correct starts from recurring mistakes agents made in commits/PRs; no-prose audits existing markdown instructions top-down.',
        },
        {
          id: 'unslop',
          command: '/unslop',
          note: 'Too narrow. Unslop rewrites phrasing to cut AI tells inside prose rather than deleting whole rules or building automated lints.',
        },
      ],
    },
    {
      id: 'catchup-scope',
      scenario:
        'You stepped away for 20 minutes while a long chat edited files and need a visual summary of only what changed since your last message plus every item waiting on you.',
      answer: 'ketchup',
      examplePrompt: '/ketchup summarize every file edited since my last message and list decisions waiting on me.',
      options: [
        {
          id: 'ketchup',
          command: '/ketchup',
          note: 'Correct. Ketchup summarizes changes in this single chat since your last message and isolates every open call that waits on your answer.',
        },
        {
          id: 'recall',
          command: '/recall',
          note: 'Too broad. Recall searches across past chat transcripts and branches from earlier days or weeks.',
        },
        {
          id: 'session-pickup',
          command: 'Session pickup playbook',
          note: 'Wrong workflow. Session pickup takes over an abandoned branch or unfinished worktree rather than summarizing active turn updates.',
        },
      ],
    },
  ];

  const lessons: PstackLesson[] = [
    {
      id: 'state-the-check',
      title: '1. Pair every prompt with an objective done check, not a how-to list',
      weakHabit:
        'Listing step-by-step tool calls or writing vague requests like "clean up tests and make it better".',
      pstackHabit:
        'State the goal, the pass/fail done check (a test command, unchanged byte output, or screenshot), and constraints like "repro first". Let poteto-mode pick the playbook steps.',
      peekPath: 'poteto-help/references/prompting.md',
      peekSummary: 'Shows the Put in / Leave out checklist used to write crisp prompts.',
      peekCode: takeLines(path.join(skillsDir, 'poteto-help', 'references', 'prompting.md'), 1, 20),
    },
    {
      id: 'repro-before-fix',
      title: '2. Prove failure on base before writing any fix',
      weakHabit:
        'Editing plausible lines from reading an error message once, then hoping tests capture the bug.',
      pstackHabit:
        'Reproduce on untouched code first. If an attempt fails twice with one shared premise, invoke Attack the Premise and prove the premise in isolation.',
      peekPath: 'poteto-mode/playbooks/bug-fix.md',
      peekSummary: 'First half of the bug-fix playbook enforcing repro and root cause before coding.',
      peekCode: takeLines(path.join(skillsDir, 'poteto-mode', 'playbooks', 'bug-fix.md'), 1, 16),
    },
    {
      id: 'fresh-subagents',
      title: '3. Give subagents fresh context and worker.md on line 1',
      weakHabit:
        'Running huge multi-turn chats until context fills, then resuming polluted agents on unrelated fixes.',
      pstackHabit:
        'Spawn fresh subagents per unit of work with worker.md on line 1 and pointers to files instead of pasting whole directories into one thread.',
      peekPath: 'poteto-mode/worker.md',
      peekSummary: '12-line operator contract injected into every delegated worker.',
      peekCode: takeLines(path.join(skillsDir, 'poteto-mode', 'worker.md'), 1, 12),
    },
    {
      id: 'multi-vendor-review',
      title: '4. Separate generator from adversarial reviewer across vendors',
      weakHabit:
        'Asking the same model session that wrote code whether the code has edge-case bugs.',
      pstackHabit:
        'Run /interrogate or /arena cross-judge using distinct model families where findings only count when proven by an executed failing test or command.',
      peekPath: 'interrogate/SKILL.md',
      peekSummary: 'Adversarial review brief requiring real executed reproduction per finding.',
      peekCode: takeLines(path.join(skillsDir, 'interrogate', 'SKILL.md'), 15, 32),
    },
    {
      id: 'encode-not-prose',
      title: '5. Turn repeated prose instructions into code, types, and scripts',
      weakHabit:
        'Adding another paragraph to AGENTS.md every time an AI makes a mistake.',
      pstackHabit:
        'Run /correct and /no-prose: make invalid states unrepresentable with types, enforce conventions in lints, and verify rules actually fail on violations.',
      peekPath: 'no-prose/SKILL.md',
      peekSummary: 'Classify agent prose and convert enforceable rules into checks.',
      peekCode: takeLines(path.join(skillsDir, 'no-prose', 'SKILL.md'), 13, 27),
    },
    {
      id: 'auditable-logs',
      title: '6. Log overnight or multi-step decisions in decisions.tsv',
      weakHabit:
        'Waking up to an unattended branch with 40 commits and no trace of why alternatives were dropped.',
      pstackHabit:
        'Use /show-me-your-work to append single-line decisions, real evidence pointers (commit SHA, test output, screenshot), and audit results.',
      peekPath: 'show-me-your-work/SKILL.md',
      peekSummary: 'Append-only TSV decision trail format for async review.',
      peekCode: takeLines(path.join(skillsDir, 'show-me-your-work', 'SKILL.md'), 11, 34),
    },
  ];

  const composerPresets: PstackComposerPreset[] = [
    {
      id: 'bug-fix',
      label: 'Bug fix',
      defaultGoal: 'Fix intermittent duplicate webhook delivery when client retries within 2 seconds.',
      defaultCheck: 'A repro script fails on main and a new regression test passes after the fix.',
      routedPlaybook: 'poteto-mode/playbooks/bug-fix.md',
      routedSkills: ['/poteto-mode', '/tdd', 'principle-fix-root-causes', 'principle-prove-it-works'],
      note: 'Triggers root-cause reproduction on untouched main before editing implementation.',
    },
    {
      id: 'feature',
      label: 'Feature',
      defaultGoal: 'Add exportable CSV ledger reports matching the existing web filter state.',
      defaultCheck: 'Playwright browser test downloads a CSV matching filtered rows and vitest suite stays green.',
      routedPlaybook: 'poteto-mode/playbooks/feature.md',
      routedSkills: ['/poteto-mode', '/architect', '/interrogate', 'principle-model-the-domain'],
      note: 'Shapes types with /architect, checkpoints concurrency, delegates code, and runs /interrogate.',
    },
    {
      id: 'overnight',
      label: 'Overnight run',
      defaultGoal: 'Migrate all 18 payment form inputs from custom state hooks to the shared form schema.',
      defaultCheck: 'pnpm test && pnpm typecheck && pnpm lint pass cleanly on every migrated module.',
      routedPlaybook: 'poteto-mode/playbooks/autonomous-run.md',
      routedSkills: ['/poteto-mode', '/show-me-your-work', 'principle-sequence-verifiable-units'],
      note: 'Works autonomously in a fresh worktree until checks pass and logs each decision.',
    },
    {
      id: 'review',
      label: 'Adversarial review',
      defaultGoal: 'Audit the current feature branch for race conditions, broken callers, and redundant comments.',
      defaultCheck: 'List only proven failures with repro commands plus /blast-radius caller verification.',
      routedPlaybook: 'Direct skill combination (no code edits)',
      routedSkills: ['/interrogate', '/blast-radius', '/no-comments'],
      note: 'Pairs cross-model adversarial testing with downstream impact checks without touching files.',
    },
    {
      id: 'automate',
      label: 'Make pstack yours',
      defaultGoal: 'Encode our repository conventions so agents stop repeating imports and missing migration checks.',
      defaultCheck: 'Every added lint fails on a synthetic violation and CLAUDE.md prose stays minimal.',
      routedPlaybook: 'Authoring / enforcement flow',
      routedSkills: ['/correct', '/no-prose', '/automate-me'],
      note: 'Converts recurring agent mistakes into hard repo checks instead of longer instructions.',
    },
  ];

  const recoveryRows: PstackRecoveryRow[] = [
    {
      symptom: 'poteto-mode stopped applying after a few turns',
      fix: 'Started with Enter on a single message. Use Custom Mode in Cursor (Option+Enter) or start each new task with /poteto-mode.',
      relatedSkill: 'poteto-mode',
    },
    {
      symptom: 'A follow-up question got treated as step 2 of the previous task',
      fix: 'Open the turn with "new task" when changing subjects so poteto-mode selects a fresh playbook.',
      relatedSkill: 'poteto-mode',
    },
    {
      symptom: 'New /setup-pstack model choices did not take effect',
      fix: 'Model setting files apply to new sessions. Open a fresh chat after running /setup-pstack.',
      relatedSkill: 'setup-pstack',
    },
    {
      symptom: 'Runs spent more tokens or time than expected',
      fix: 'Run /setup-pstack with medium or small budget, map routine seats to auto or inherit-parent, and save /poteto-mode for non-trivial work.',
      relatedSkill: 'setup-pstack',
    },
    {
      symptom: 'A pstack skill did not auto-trigger from plain wording',
      fix: 'Only setup-pstack and find-skills auto-trigger. All 59 other skills set disable-model-invocation: true so they wait for explicit /skill-name.',
      relatedSkill: 'poteto-help',
    },
    {
      symptom: 'Parallel workers overwrote each other in the working copy',
      fix: 'Give every writing worker an isolated worktree or separate output directory per Separate Before Serializing Shared State.',
      relatedSkill: 'swarm',
    },
    {
      symptom: 'An overnight loop kept spinning without completing work',
      fix: 'Replace time-based prompts with a concrete executable pass/fail predicate and a stop instruction when stuck.',
      relatedSkill: 'poteto-help',
    },
    {
      symptom: 'An agent claimed "done" from a passing build log alone',
      fix: 'Reply: "Apply prove it works. Run the actual command and show me the real output."',
      relatedSkill: 'principle-prove-it-works',
    },
  ];

  return {
    counts: {
      totalSkills: dirs.length,
      workflowSkills: skills.length,
      principles: principles.length,
      playbooks: playbooks.length,
      autoTriggerSkills,
      explicitOnlySkills,
      modeLines: modeLines.length,
      rolesConfigured: modelRoles.length,
    },
    skills,
    playbooks,
    principles,
    layers,
    modeLines,
    xrayZones,
    modelRoles,
    budgetPresets,
    harnessConfigs,
    harnessRows,
    instinctDrills,
    lessons,
    composerPresets,
    recoveryRows,
  };
}

export async function loadPstackSnapshot(): Promise<PstackSnapshot> {
  if (process.env.PSTACK_REFRESH_LIVE === '1') {
    return buildLivePstackSnapshot();
  }
  return snapshotData as PstackSnapshot;
}
