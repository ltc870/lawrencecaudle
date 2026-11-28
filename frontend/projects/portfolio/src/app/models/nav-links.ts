import type { NavLink } from '@shared/models/nav-link';

export const portfolioNavLinks: readonly NavLink[] = [
  { kind: 'route', label: 'About', path: '/about' },
  { kind: 'route', label: 'Projects', path: '/projects' },
  { kind: 'external', label: 'Blog ->', url: 'https://blog.lawrencecaudle.com' },
  { kind: 'route', label: 'Contact', path: '/contact' },
];
