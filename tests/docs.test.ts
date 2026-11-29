import { describe, expect, it } from 'vitest';
import { docsUrl, handoverText, repoHome, repoUrl } from '../src/docs';

describe('guide links', () => {
  it('point at the repository the site is published from', () => {
    expect(docsUrl('MANUAL.md', { hostname: 'someone.github.io', pathname: '/MyRepo/' })).toBe('https://github.com/someone/MyRepo/blob/main/docs/MANUAL.md');
    expect(docsUrl('MANUAL.he.md', { hostname: 'someone.github.io', pathname: '/MyRepo/index.html' })).toBe('https://github.com/someone/MyRepo/blob/main/docs/MANUAL.he.md');
  });
  it('are hidden on other hosts', () => {
    expect(docsUrl('MANUAL.md', { hostname: 'localhost', pathname: '/' })).toBeNull();
    expect(docsUrl('MANUAL.md', { hostname: 'someone.github.io', pathname: '/' })).toBeNull();
  });
});

describe('repository file links', () => {
  it('point at files at the top of the repository, and only on GitHub Pages', () => {
    expect(repoUrl('HANDOVER.md', { hostname: 'someone.github.io', pathname: '/MyRepo/beta/' })).toBe('https://github.com/someone/MyRepo/blob/main/HANDOVER.md');
    expect(repoUrl('README.md', { hostname: 'localhost', pathname: '/' })).toBeNull();
  });
});

describe('handover file', () => {
  const md = '# Handover\n\nthis repository';
  it('names the original repository and app at the top on GitHub Pages', () => {
    const loc = { hostname: 'someone.github.io', pathname: '/MyRepo/beta/' };
    expect(repoHome(loc)).toBe('https://github.com/someone/MyRepo');
    expect(handoverText(md, loc)).toBe('> **Original repository:** https://github.com/someone/MyRepo (the published app: https://someone.github.io/MyRepo/)\n\n' + md);
  });
  it('is the file as it is elsewhere', () => {
    expect(handoverText(md, { hostname: 'localhost', pathname: '/' })).toBe(md);
  });
});

