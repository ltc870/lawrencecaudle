import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Journey } from './journey';
import { provideRouter } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

describe('Journey', () => {
  let component: Journey;
  let fixture: ComponentFixture<Journey>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Journey],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Journey);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should name the section by its h2 heading', () => {
    const section = element.querySelector('.lc-section');
    const ariaLabelledbyAttribute = section?.getAttribute('aria-labelledby');
    const heading = element.querySelector(`#${ariaLabelledbyAttribute}`);
    const headingText = heading?.textContent.trim();

    expect(ariaLabelledbyAttribute).toBe('journey-title');
    expect(heading?.tagName).toBe('H2');
    expect(headingText).toBe('From agriculture to software engineering');
  });

  it('should link the header action to the about page', () => {
    const actionLink = element.querySelector('.lc-sec-head__action');
    const actionLinkHref = actionLink?.getAttribute('href');
    const actionLinkText = actionLink?.textContent.trim();
    const actionTarget = actionLink?.getAttribute('target');

    expect(actionLinkHref).toBe('/about');
    expect(actionLinkText).toBe('More about me ->');
    expect(actionTarget).toBeNull();
  });

  it('should show the timeline inside the card with one item per step', () => {
    const journeyTimeline = element.querySelector('.lc-card lc-journey-timeline');
    const listItems = element.querySelectorAll('ol.lc-timeline > li');

    expect(journeyTimeline).not.toBeNull();
    expect(listItems.length).toBe(component.steps.length);
  });

  it('should render no section when no project is featured', async () => {
    Object.assign(component, { steps: [] });
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    await fixture.whenStable();

    const section = element.querySelector('.lc-section');
    expect(section).toBeNull();
  });
});
