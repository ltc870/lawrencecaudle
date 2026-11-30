import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NowState } from '../../../models/now-item';
import { nowItems } from '../../../models/now-items';
import { Hero } from './hero';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('labels the section with its heading', () => {
    const section = element.querySelector('section');
    const headings = element.querySelectorAll('h1');

    expect(headings.length).toBe(1);
    expect(section?.getAttribute('aria-labelledby')).toBe(headings[0].id);
  });

  it('links the primary and secondary actions to their routes', () => {
    const primary = element.querySelector('.lc-btn--primary');
    const secondary = element.querySelector('.lc-btn--secondary');

    expect(primary?.getAttribute('href')).toBe('/projects');
    expect(secondary?.getAttribute('href')).toBe('/resume');
  });

  it('opens the external links in a new tab with hidden context', () => {
    const externalLinks = Array.from(element.querySelectorAll('a[target="_blank"]'));

    // The blog button and "Build notes".
    expect(externalLinks.length).toBe(2);

    for (const link of externalLinks) {
      expect(link.getAttribute('href')).toBe('https://blog.lawrencecaudle.com');
      expect(link.getAttribute('rel')).toBe('noopener');
      expect(link.querySelector('.lc-sr-only')).not.toBeNull();
    }
  });

  it('renders one row per item, in order', () => {
    const rows = Array.from(element.querySelectorAll('.lc-now__row'));

    expect(rows.length).toBe(nowItems.length);

    rows.forEach((row, index) => {
      const title = row.querySelector('.lc-now__title')?.textContent?.trim();
      expect(title).toBe(nowItems[index].title);
    });
  });

  it('numbers the rows from 01', () => {
    const rowNumbers = Array.from(element.querySelectorAll('.lc-now__idx'));

    rowNumbers.forEach((rowNumber, index) => {
      const text = rowNumber.textContent?.trim() ?? '';
      expect(text).toHaveLength(2);
      expect(Number(text)).toBe(index + 1);
    });
  });

  it('gives each state tag its base class, modifier and label', () => {
    const expectedLabels: Record<NowState, string> = {
      now: 'Now',
      ongoing: 'Ongoing',
      next: 'Next',
    };
    const rows = Array.from(element.querySelectorAll('.lc-now__row'));

    rows.forEach((row, index) => {
      const tag = row.lastElementChild;
      const state = nowItems[index].state;

      expect(tag?.classList).toContain('lc-now__state');
      expect(tag?.classList).toContain(`lc-now__state--${state}`);
      expect(tag?.textContent?.trim()).toBe(expectedLabels[state]);
    });
  });
});
