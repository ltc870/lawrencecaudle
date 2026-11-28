export type NavLinkIcon = 'rss';

interface NavLinkBase {
  readonly label: string;
  readonly icon?: NavLinkIcon;
}

export interface RouteNavLink extends NavLinkBase {
  readonly kind: 'route';
  readonly path: string;
}

export interface FileNavLink extends NavLinkBase {
  readonly kind: 'file';
  readonly path: string;
}

export interface ExternalNavLink extends NavLinkBase {
  readonly kind: 'external';
  readonly url: string;
}

export type NavLink = RouteNavLink | FileNavLink | ExternalNavLink;
