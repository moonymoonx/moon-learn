import type { LearningModule } from '../../platform/types';

export const pstackModule: LearningModule = {
  id: 'pstack',
  wordmark: 'PSTACK',
  subtitle: 'Field Guide',
  title: 'pstack Field Guide',
  tagline: 'Learn what AI agent skills are, snap pstack pieces together step by step, and download your own SKILL.md.',
  visualSystem: 'Step-by-Step Skill Assembly Manual',
  badge: 'Agent skills 101',
  homeHref: 'pstack',
  storageKey: 'pstack-learn-visited',
  standaloneFile: 'exports/pstack-field-guide.html',
  footerSource:
    'Built from cursor/plugins pstack skills and poteto-mode playbooks. Styled as a Step-by-Step Skill Assembly Manual.',
  tocRootMargin: '-120px 0px -60% 0px',
  fonts: [
    { family: 'Alumni Sans', file: 'alumnisans.ttf', weight: '100 900', preload: true },
    { family: 'Albert Sans', file: 'albertsans.ttf', weight: '100 900', preload: true },
    { family: 'JetBrains Mono', file: 'jetbrainsmono.ttf', weight: '100 800' },
  ],
  chapters: [
    { slug: 'overview', href: 'pstack', label: 'What & Why', railLabel: '01 What & Why' },
    { slug: 'anatomy', href: 'pstack/anatomy', label: 'How Skills Work', railLabel: '02 How Skills Work' },
    { slug: 'playbook', href: 'pstack/playbook', label: 'Daily Playbook', railLabel: '03 Daily Playbook' },
    {
      slug: 'make-it-yours',
      href: 'pstack/make-it-yours',
      label: 'Build Your Own',
      railLabel: '04 Build Your Own',
    },
  ],
};
