// Links to the guides in the repository. Worked out from the site address
// (https://USER.github.io/REPO/ → https://github.com/USER/REPO), so no
// username is written in the source. Elsewhere (localhost, other hosts) there is no link.

export function docsUrl(file: string, loc: { hostname: string; pathname: string } = location): string | null {
  return repoUrl('docs/' + file, loc);
}

/** Any file of the repository (e.g. "README.md" at the top, or "docs/TAXES.md"). */
export function repoUrl(path: string, loc: { hostname: string; pathname: string } = location): string | null {
  if (!/\.github\.io$/i.test(loc.hostname)) return null;
  const user = loc.hostname.split('.')[0];
  const repo = loc.pathname.split('/').filter(Boolean)[0];
  if (!user || !repo) return null;
  return `https://github.com/${user}/${repo}/blob/main/${path}`;
}

/** The repository's own page (e.g. https://github.com/USER/REPO), or null off GitHub Pages. */
export function repoHome(loc: { hostname: string; pathname: string } = location): string | null {
  return repoUrl('', loc)?.replace(/\/blob\/main\/$/, '') ?? null;
}

/**
 * HANDOVER.md as given to someone's AI assistant: the file itself, with the original repository
 * and app address added at the top when known (the file says "this repository" without naming it).
 */
export function handoverText(md: string, loc: { hostname: string; pathname: string; origin?: string } = location): string {
  const home = repoHome(loc);
  if (!home) return md;
  const app = `https://${loc.hostname}/${loc.pathname.split('/').filter(Boolean)[0]}/`;
  return `> **Original repository:** ${home} (the published app: ${app})\n\n${md}`;
}

