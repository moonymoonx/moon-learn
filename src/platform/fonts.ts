import type { ModuleFont } from './types';

export function buildFontFaceCss(
  fonts: readonly ModuleFont[],
  resolveFontUrl: (file: string) => string,
): string {
  return fonts
    .map(
      ({ family, file, weight }) => `@font-face {
  font-family: "${family}";
  font-style: normal;
  font-weight: ${weight};
  font-display: swap;
  src: url("${resolveFontUrl(file)}") format("truetype");
}`,
    )
    .join('\n');
}
