import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nav } from './nav';
import { provideRouter, Router } from '@angular/router';
import { Component } from '@angular/core';
import { NavLink } from '@shared/models/nav-link';

@Component({ template: '' })
class EmptyPage {}

const testLinks: readonly NavLink[] = [
  { kind: 'route', label: 'Home', path: '/' },
  { kind: 'route', label: 'About', path: '/about' },
  { kind: 'file', label: 'RSS', path: '/rss.xml', icon: 'rss' },
  { kind: 'external', label: 'Other site ->', url: 'https://example.com' },
];

describe('Nav', () => {
  let fixture: ComponentFixture<Nav>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nav],
      providers: [
        provideRouter([
          { path: '', component: EmptyPage },
          { path: 'about', component: EmptyPage },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Nav);
    fixture.componentRef.setInput('links', testLinks);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  function navLink(label: string): HTMLAnchorElement {
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('.lc-navlink'));
    const match = links.find((link) => link.textContent?.includes(label));
    if (!match) {
      throw new Error(`No nav link labeled "${label}"`);
    }
    return match;
  }

  function spokenWords(text: string): string[] {
    return text
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word.length > 0);
  }

  it('renders one link per entry, in order', () => {
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('.lc-navlink'));
    const labels = links.map((link) => link.textContent?.replace(/\s+/g, ' ').trim());

    expect(labels).toEqual([
      'Home',
      'About',
      'RSS',
      'Other site -> (external site, opens in a new tab)',
    ]);
  });

  it('marks only the current route with aria-current="page"', async () => {
    await TestBed.inject(Router).navigateByUrl('/about');
    await fixture.whenStable();

    expect(navLink('About').getAttribute('aria-current')).toBe('page');
    expect(navLink('Home').hasAttribute('aria-current')).toBe(false);
  });

  it('gives a file link a plain href and the RSS icon', () => {
    expect(navLink('RSS').getAttribute('href')).toBe('/rss.xml');
    expect(navLink('RSS').querySelector('ng-icon')).not.toBeNull();
  });

  it('opens an external link in a new tab and says so to the screen readers', () => {
    const externalLink = navLink('Other site');
    expect(externalLink.getAttribute('href')).toBe('https://example.com');
    expect(externalLink.getAttribute('target')).toBe('_blank');
    expect(externalLink.getAttribute('rel')).toBe('noopener');
    expect(externalLink.querySelector('.lc-sr-only')?.textContent).toContain('opens in a new tab');
  });

  it('moves focus to <main> from the skip link without navigating', () => {
    const mainElement = document.createElement('main');
    mainElement.id = 'main';
    mainElement.tabIndex = -1;
    document.body.append(mainElement);
    const skipLink = element.querySelector<HTMLAnchorElement>('.lc-skip-link')!;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    skipLink.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(mainElement);

    mainElement.remove();
  });

  it("includes the wordmark's visible text in its accessible name", () => {
    const wordmarkLink = element.querySelector<HTMLAnchorElement>('.lc-wordmark');
    const visibleWords = spokenWords(wordmarkLink?.textContent ?? '');
    const nameWords = spokenWords(wordmarkLink?.getAttribute('aria-label') ?? '');

    expect(visibleWords).toEqual(['lc', 'lawrence', 'caudle']);
    expect(nameWords.slice(0, visibleWords.length)).toEqual(visibleWords);
  });
});
