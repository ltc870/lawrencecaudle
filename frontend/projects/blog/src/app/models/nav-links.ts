import type { NavLink } from '@shared/models/nav-link';

export const blogNavLinks: readonly NavLink[] = [
  { kind: 'route', label: 'Home', path: '/' },
  { kind: 'route', label: 'Tags', path: '/tags' },
  { kind: 'route', label: 'About', path: '/about' },
  { kind: 'file', label: 'RSS', path: '/rss.xml', icon: 'rss' },
  { kind: 'external', label: 'lawrencecaudle.com ->', url: 'https://lawrencecaudle.com' },
];
