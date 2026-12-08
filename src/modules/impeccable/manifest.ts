import type { LearningModule } from '../../platform/types';

export const impeccableModule: LearningModule = {
  id: 'impeccable',
  wordmark: 'IMPECCABLE',
  subtitle: 'Field Guide',
  title: 'Impeccable Field Guide',
  tagline: 'Dissect AI UI slop, trace modular skill architecture, and build your own design-critique skills.',
  visualSystem: 'Raked Timetable Slide-Rack',
  badge: 'Design craft',
  homeHref: 'impeccable',
  storageKey: 'impeccable-learn-visited',
  standaloneFile: 'exports/impeccable-field-guide.html',
  footerSource:
    'Built from moonymoonx/impeccable-moon metadata and rules. Styled in Raked Timetable Slide-Rack.',
  tocRootMargin: '-110px 0px -65% 0px',
  fonts: [
    { family: 'Alumni Sans', file: 'alumnisans.ttf', weight: '100 900', preload: true },
    { family: 'Albert Sans', file: 'albertsans.ttf', weight: '100 900', preload: true },
    { family: 'JetBrains Mono', file: 'jetbrainsmono.ttf', weight: '100 800' },
  ],
  chapters: [
    { slug: 'overview', href: 'impeccable', label: 'Overview', railLabel: 'Overview: what and why' },
    { slug: 'anatomy', href: 'impeccable/anatomy', label: 'Anatomy', railLabel: '1. Anatomy: how it is built' },
    { slug: 'playbook', href: 'impeccable/playbook', label: 'Playbook', railLabel: '2. Playbook: how to use it' },
    {
      slug: 'craft-a-skill',
      href: 'impeccable/craft-a-skill',
      label: 'Craft a skill',
      railLabel: '3. Craft your own skill',
    },
  ],
};
