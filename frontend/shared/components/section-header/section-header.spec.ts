import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SectionHeader } from './section-header';
import { provideRouter } from '@angular/router';
import { ExternalNavLink, FileNavLink, RouteNavLink } from '@shared/models/nav-link';

describe('SectionHeader', () => {
  let component: SectionHeader;
  let fixture: ComponentFixture<SectionHeader>;
  let element: HTMLElement;

  const routeAction: RouteNavLink = {
    kind: 'route',
    path: '/projects',
    label: 'View all projects ->',
  };

  const fileAction: FileNavLink = {
    kind: 'file',
    path: '/rss.xml',
    label: 'RSS',
  };

  const externalAction: ExternalNavLink = {
    kind: 'external',
    url: 'https://blog.lawrencecaudle.com',
    label: 'Read the blog ->',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SectionHeader);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('label', 'selected projects');
    fixture.componentRef.setInput('heading', "Things I've built, and things I'm building");
    fixture.componentRef.setInput('headingId', 'projects-title');
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('the label should get its "//" prefix', () => {
    const paragraph = element.querySelector('.lc-label');
    const text = paragraph?.textContent.trim();
    expect(text).toBe('// selected projects');
  });

  it('the heading should get its text and its id', () => {
    const heading = element.querySelector('h2');
    const headingId = heading?.id;
    const text = heading?.textContent.trim();
    expect(text).toBe("Things I've built, and things I'm building");
    expect(headingId).toBe('projects-title');
  });

  it('no lead and no action by default', () => {
    const lead = element.querySelector('.lc-sec-head__lead');
    const anchorElement = element.querySelector('a');
    expect(lead).toBeNull();
    expect(anchorElement).toBeNull();
  });

  it('the lead shows when set', async () => {
    fixture.componentRef.setInput(
      'lead',
      'Each stop taught me something I still use when I build.',
    );
    await fixture.whenStable();

    const lead = element.querySelector('.lc-sec-head__lead');
    const leadText = lead?.textContent.trim();
    expect(leadText).toBe('Each stop taught me something I still use when I build.');
  });

  it('route action', async () => {
    fixture.componentRef.setInput('action', routeAction);
    await fixture.whenStable();

    const action = element.querySelector('.lc-sec-head__action');
    const hrefAttribute = action?.getAttribute('href');
    const text = action?.textContent.trim();
    const target = action?.getAttribute('target');

    expect(hrefAttribute).toBe('/projects');
    expect(text).toBe('View all projects ->');
    expect(target).toBeNull();
  });

  it('file action', async () => {
    fixture.componentRef.setInput('action', fileAction);
    await fixture.whenStable();

    const action = element.querySelector('.lc-sec-head__action');
    const hrefAttribute = action?.getAttribute('href');
    const text = action?.textContent.trim();
    const target = action?.getAttribute('target');

    expect(hrefAttribute).toBe('/rss.xml');
    expect(text).toBe('RSS');
    expect(target).toBeNull();
  });

  it('external action', async () => {
    fixture.componentRef.setInput('action', externalAction);
    await fixture.whenStable();

    const action = element.querySelector('.lc-sec-head__action');
    const span = action?.querySelector('.lc-sr-only');
    const spanText = span?.textContent?.trim();
    const urlAttribute = action?.getAttribute('href');
    const target = action?.getAttribute('target');
    const rel = action?.getAttribute('rel');

    expect(urlAttribute).toBe('https://blog.lawrencecaudle.com');
    expect(spanText).toBe('(external site, opens in a new tab)');
    expect(target).toBe('_blank');
    expect(rel).toBe('noopener');
  });
});
