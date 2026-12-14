import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectCard } from './project-card';
import { Project } from '../../models/project';
import { provideRouter } from '@angular/router';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;
  let element: HTMLElement;

  const noLinksProject: Project = {
    slug: 'dsa-textbook',
    title: 'Phase 1 DSA textbook',
    summary: 'any summary',
    status: 'in-progress',
    featured: true,
    tech: ['csharp', 'react'],
  };

  const bothLinksProject: Project = {
    slug: 'example-shipped',
    title: 'Example shipped project',
    summary: 'any summary',
    status: 'shipped',
    featured: true,
    tech: ['csharp'],
    demoUrl: 'https://example.com/demo',
    sourceUrl: 'https://github.com/ltc870/example',
  };

  const sourceOnlyProject: Project = {
    slug: 'blog',
    title: 'blog.lawrencecaudle.com',
    summary: 'any summary',
    status: 'in-progress',
    featured: true,
    tech: ['csharp', 'react'],
    sourceUrl: 'https://github.com/ltc870/example',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('project', noLinksProject);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('the status pill should keeps its base class, gets the right color modifier, and shows the right text', () => {
    const span = element.querySelector('.lc-status');
    const hasLCStatusClass = span?.classList.contains('lc-status');
    const hasLCStatusProgressClass = span?.classList.contains('lc-status--progress');
    const spanText = span?.textContent.trim();

    expect(hasLCStatusClass).toBe(true);
    expect(hasLCStatusProgressClass).toBe(true);
    expect(spanText).toBe('In progress');
  });

  it("should show the slug and an h3 title linking to the project's page", () => {
    const head = element.querySelector('.lc-project-card__head');
    const slug = head?.querySelector('.lc-meta');
    const slugText = slug?.textContent.trim();
    const h3 = element.querySelector('h3');
    const h2 = element.querySelector('h2');
    const link = h3?.querySelector('a');
    const linkHrefAttribute = link?.getAttribute('href');
    const linkText = link?.textContent.trim();

    expect(slugText).toBe('dsa-textbook');
    expect(h3).not.toBeNull();
    expect(h2).toBeNull();
    expect(linkHrefAttribute).toBe('/projects/dsa-textbook');
    expect(linkText).toBe('Phase 1 DSA textbook');
  });

  it('should use an h2 title when headingLevel is 2', async () => {
    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();

    const h2 = element.querySelector('h2');
    const h3 = element.querySelector('h3');
    const h2Text = h2?.textContent.trim();
    expect(h2).not.toBeNull();
    expect(h2Text).toBe('Phase 1 DSA textbook');
    expect(h3).toBeNull();
  });

  it('should show one chip per tech, with its label, in order', () => {
    const chips = element.querySelectorAll('.lc-chip');
    const chipLabels = Array.from(chips).map((chip) => chip.textContent.trim());
    expect(chipLabels).toEqual(['C#', 'React']);
  });

  it('should show the no-links text and no buttons when a project has no URLs', () => {
    const button = element.querySelector('.lc-btn');
    const actionRow = element.querySelector('.lc-project-card__actions');
    const noLinksText = actionRow?.querySelector('.lc-meta')?.textContent.trim();

    expect(button).toBeNull();
    expect(noLinksText).toBe('No public links. Details inside ->');
  });

  it('should show the Shipped pill and both buttons, demo first, when a project has both URLs', async () => {
    fixture.componentRef.setInput('project', bothLinksProject);
    await fixture.whenStable();

    const pill = element.querySelector('.lc-status');
    const pillContainsPublished = pill?.classList.contains('lc-status--published');
    const pillText = pill?.textContent.trim();
    const buttons = element.querySelectorAll('.lc-btn');
    const buttonList = Array.from(buttons);
    const buttonListLength = buttonList.length;
    const firstButton = buttonList[0];
    const firstButtonHref = firstButton?.getAttribute('href');
    const firstButtonTarget = firstButton?.getAttribute('target');
    const firstButtonRel = firstButton?.getAttribute('rel');
    const firstButtonText = firstButton?.textContent.trim();
    const firstButtonSpan = firstButton?.querySelector('.lc-sr-only');
    const firstButtonSpanText = firstButtonSpan?.textContent.trim();
    const secondButton = buttonList[1];
    const secondButtonHref = secondButton?.getAttribute('href');
    const secondButtonTarget = secondButton?.getAttribute('target');
    const secondButtonRel = secondButton?.getAttribute('rel');
    const secondButtonText = secondButton?.textContent.trim();
    const secondButtonSpan = secondButton?.querySelector('.lc-sr-only');
    const secondButtonSpanText = secondButtonSpan?.textContent.trim();
    const actionRow = element.querySelector('.lc-project-card__actions');
    const noLinksText = actionRow?.querySelector('.lc-meta');

    expect(pillContainsPublished).toBe(true);
    expect(pillText).toBe('Shipped');
    expect(buttonListLength).toBe(2);
    expect(firstButtonHref).toBe('https://example.com/demo');
    expect(firstButtonTarget).toBe('_blank');
    expect(firstButtonRel).toBe('noopener');
    expect(firstButtonText).toContain('Live demo ->');
    expect(firstButtonSpanText).toBe('(opens in a new tab)');
    expect(secondButtonHref).toBe('https://github.com/ltc870/example');
    expect(secondButtonTarget).toBe('_blank');
    expect(secondButtonRel).toBe('noopener');
    expect(secondButtonText).toContain('Source ->');
    expect(secondButtonSpanText).toBe('(opens in a new tab)');
    expect(noLinksText).toBeNull();
  });

  it('should show only the Source button when a project has only a source URL', async () => {
    fixture.componentRef.setInput('project', sourceOnlyProject);
    await fixture.whenStable();

    const buttons = element.querySelectorAll('.lc-btn');
    const buttonArray = Array.from(buttons);
    const buttonArrayLength = buttonArray.length;
    const firstButton = buttonArray[0];
    const firstButtonText = firstButton.textContent.trim();
    const firstButtonHref = firstButton.getAttribute('href');

    expect(buttonArrayLength).toBe(1);
    expect(firstButtonText).toContain('Source ->');
    expect(firstButtonHref).toBe('https://github.com/ltc870/example');
  });
});
