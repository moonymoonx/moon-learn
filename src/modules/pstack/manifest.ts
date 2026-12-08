import type { LearningModule } from '../../platform/types';

export const pstackModule: LearningModule = {
  id: 'pstack',
  wordmark: 'PSTACK',
  subtitle: 'Field Guide',
  title: 'pstack Field Guide',
  tagline: 'Master poteto-mode workflows, model budgets, playbooks, and engineering rigor principles.',
  visualSystem: 'Paper and Instruments',
  badge: 'Engineering rigor',
  homeHref: 'pstack',
  storageKey: 'pstack-learn-visited',
  standaloneFile: 'exports/pstack-field-guide.html',
  footerSource:
    'Built from cursor/plugins pstack skills and poteto-mode playbooks. Styled with Paper and Instruments.',
  tocRootMargin: '-90px 0px -65% 0px',
  fonts: [
    { family: 'Alumni Sans', file: 'alumnisans.ttf', weight: '100 900', preload: true },
    { family: 'Albert Sans', file: 'albertsans.ttf', weight: '100 900', preload: true },
    { family: 'JetBrains Mono', file: 'jetbrainsmono.ttf', weight: '100 800' },
  ],
  chapters: [
    { slug: 'overview', href: 'pstack', label: 'Overview', railLabel: 'Overview: what and why' },
    { slug: 'anatomy', href: 'pstack/anatomy', label: 'Anatomy', railLabel: '1. Anatomy: how it is built' },
    { slug: 'playbook', href: 'pstack/playbook', label: 'Playbook', railLabel: '2. Playbook: how to use it' },
    {
      slug: 'make-it-yours',
      href: 'pstack/make-it-yours',
      label: 'Make it yours',
      railLabel: '3. Make pstack yours',
    },
  ],
};
