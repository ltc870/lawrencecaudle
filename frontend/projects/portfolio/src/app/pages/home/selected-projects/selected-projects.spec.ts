import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectedProjects, selectFeaturedProjects } from './selected-projects';
import { provideRouter } from '@angular/router';
import { Project } from '../../../models/project';
import { ChangeDetectorRef } from '@angular/core';

describe('SelectedProjects', () => {
  let component: SelectedProjects;
  let fixture: ComponentFixture<SelectedProjects>;
  let element: HTMLElement;

  function makeProject(slug: string, featured: boolean): Project {
    return {
      slug,
      featured,
      title: 'example title',
      summary: 'example summary',
      status: 'in-progress',
      tech: ['csharp'],
    };
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedProjects],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectedProjects);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should name the section by its h2 heading', () => {
    const section = element.querySelector('.lc-section');
    const labelledBy = section?.getAttribute('aria-labelledby');
    const heading = element.querySelector(`#${labelledBy}`);
    const headingText = heading?.textContent.trim();

    expect(labelledBy).toBe('projects-title');
    expect(heading?.tagName).toBe('H2');
    expect(headingText).toBe("Things I've built, and things I'm building");
  });

  it('should link the header action to the projects page', () => {
    const actionLink = element.querySelector('.lc-sec-head__action');
    const actionLinkHref = actionLink?.getAttribute('href');
    const actionLinkText = actionLink?.textContent.trim();
    const actionLinkTarget = actionLink?.getAttribute('target');

    expect(actionLinkHref).toBe('/projects');
    expect(actionLinkText).toBe('View all projects ->');
    expect(actionLinkTarget).toBeNull();
  });

  it('should keep at most three featured projects, the first three in list order', () => {
    const projectList = [
      makeProject('one', true),
      makeProject('two', true),
      makeProject('three', true),
      makeProject('four', true),
      makeProject('five', true),
    ];

    const selectedProjects = selectFeaturedProjects(projectList);
    const slugList = selectedProjects.map((project) => project.slug);

    expect(slugList).toEqual(['one', 'two', 'three']);
  });

  it('should skip projects that are not featured and keep the rest in order', () => {
    const projectList = [
      makeProject('one', true),
      makeProject('two', false),
      makeProject('three', true),
      makeProject('four', false),
      makeProject('five', true),
    ];

    const selectedProjects = selectFeaturedProjects(projectList);
    const slugList = selectedProjects.map((project) => project.slug);

    expect(slugList).toEqual(['one', 'three', 'five']);
  });

  it('should return an empty list when no project is featured', () => {
    const projectList = [
      makeProject('one', false),
      makeProject('two', false),
      makeProject('three', false),
      makeProject('four', false),
      makeProject('five', false),
    ];

    const selectedProjects = selectFeaturedProjects(projectList);

    expect(selectedProjects.length).toBe(0);
  });

  it('should render no section when no project is featured', async () => {
    Object.assign(component, { featuredProjects: [] });
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    await fixture.whenStable();

    const section = element.querySelector('section');

    expect(section).toBeNull();
  });
});
