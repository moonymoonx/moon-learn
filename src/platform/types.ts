export interface ModuleFont {
  family: string;
  file: string;
  weight: string;
  preload?: boolean;
}

export interface ModuleChapter {
  slug: string;
  href: string;
  label: string;
  railLabel: string;
}

export interface LearningModule {
  id: string;
  wordmark: string;
  subtitle: string;
  title: string;
  tagline: string;
  visualSystem: string;
  badge: string;
  homeHref: string;
  storageKey: string;
  standaloneFile: string;
  footerSource: string;
  tocRootMargin: string;
  fonts: readonly ModuleFont[];
  chapters: readonly ModuleChapter[];
}
