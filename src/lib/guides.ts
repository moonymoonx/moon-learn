export type GuideId = 'impeccable' | 'pstack';

export interface GuideNavItem {
  href: string;
  slug: string;
  label: string;
  railLabel: string;
}

export interface GuideConfig {
  id: GuideId;
  wordmark: string;
  subtitle: string;
  homeHref: string;
  storageKey: string;
  switchLabel: string;
  switchHref: string;
  footerSource: string;
  navItems: GuideNavItem[];
}

export const GUIDE_CONFIGS: Record<GuideId, GuideConfig> = {
  impeccable: {
    id: 'impeccable',
    wordmark: 'IMPECCABLE',
    subtitle: 'Field Guide',
    homeHref: '',
    storageKey: 'impeccable-learn-visited',
    switchLabel: 'pstack guide',
    switchHref: 'pstack',
    footerSource:
      'Built from moonymoonx/impeccable-moon metadata and rules. Styled in Raked Timetable Slide-Rack.',
    navItems: [
      { href: '', slug: 'overview', label: 'Overview', railLabel: 'Overview: what and why' },
      { href: 'anatomy', slug: 'anatomy', label: 'Anatomy', railLabel: '1. Anatomy: how it is built' },
      { href: 'playbook', slug: 'playbook', label: 'Playbook', railLabel: '2. Playbook: how to use it' },
      { href: 'craft-a-skill', slug: 'craft-a-skill', label: 'Craft a skill', railLabel: '3. Craft your own skill' },
    ],
  },
  pstack: {
    id: 'pstack',
    wordmark: 'PSTACK',
    subtitle: 'Field Guide',
    homeHref: 'pstack',
    storageKey: 'pstack-learn-visited',
    switchLabel: 'Impeccable guide',
    switchHref: '',
    footerSource:
      'Built from cursor/plugins pstack skills and poteto-mode playbooks. Styled with Paper and Instruments.',
    navItems: [
      { href: 'pstack', slug: 'overview', label: 'Overview', railLabel: 'Overview: what and why' },
      { href: 'pstack/anatomy', slug: 'anatomy', label: 'Anatomy', railLabel: '1. Anatomy: how it is built' },
      { href: 'pstack/playbook', slug: 'playbook', label: 'Playbook', railLabel: '2. Playbook: how to use it' },
      { href: 'pstack/make-it-yours', slug: 'make-it-yours', label: 'Make it yours', railLabel: '3. Make pstack yours' },
    ],
  },
};
