import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JourneyTimeline } from './journey-timeline';
import type { JourneyStep } from '../../models/journey-step';

const testSteps: readonly JourneyStep[] = [
  {
    title: 'Example past stop',
    when: '2001 - 2005',
    summary: 'Past summary.',
    state: 'past',
  },
  {
    title: 'Example current stop',
    when: '2006 - now',
    summary: 'Current summary.',
    state: 'now',
  },
  {
    title: 'Example next stop',
    when: 'next stop',
    summary: 'Next summary.',
    state: 'next',
  },
];

describe('JourneyTimeline', () => {
  let component: JourneyTimeline;
  let fixture: ComponentFixture<JourneyTimeline>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JourneyTimeline],
    }).compileComponents();

    fixture = TestBed.createComponent(JourneyTimeline);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('steps', testSteps);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one list item per step, in list order', () => {
    const listItems = element.querySelectorAll('ol.lc-timeline > li');
    const listItemTitles = Array.from(listItems).map((item) =>
      item.querySelector('.lc-step__title')?.textContent.trim(),
    );

    expect(listItemTitles).toEqual([
      'Example past stop',
      'Example current stop',
      'Example next stop',
    ]);
  });

  it('should number the dots from 01 and hide them from screen readers', () => {
    const stepDots = element.querySelectorAll('.lc-step__dot');
    const listOfDotsText = Array.from(stepDots).map((dot) => dot.textContent.trim());
    const listOfDotsAriaAttribute = Array.from(stepDots).map((dot) =>
      dot.getAttribute('aria-hidden'),
    );

    expect(listOfDotsText).toEqual(['01', '02', '03']);
    expect(listOfDotsAriaAttribute).toEqual(['true', 'true', 'true']);
  });

  it('should give each step the lc-step class and its state modifier', () => {
    const listItems = element.querySelectorAll('ol.lc-timeline > li');
    const hasBaseClass = Array.from(listItems).map((listItem) =>
      listItem.classList.contains('lc-step'),
    );
    const stateModifiers = Array.from(listItems).map((listItem) =>
      Array.from(listItem.classList).find((className) => className.startsWith('lc-step--')),
    );

    expect(hasBaseClass).toEqual([true, true, true]);
    expect(stateModifiers).toEqual(['lc-step--past', 'lc-step--now', 'lc-step--next']);
  });

  it('should mark only the current step with aria-current="step"', () => {
    const listItems = element.querySelectorAll('ol.lc-timeline > li');
    const ariaCurrentList = Array.from(listItems).map((listItem) =>
      listItem.getAttribute('aria-current'),
    );

    expect(ariaCurrentList).toEqual([null, 'step', null]);
  });

  it('should use h3 titles by default and h2 when headingLevel is 2', async () => {
    const defaultTagNames = Array.from(element.querySelectorAll('.lc-step__title')).map(
      (title) => title.tagName,
    );

    expect(defaultTagNames).toEqual(['H3', 'H3', 'H3']);

    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();
    const levelTwoTagNames = Array.from(element.querySelectorAll('.lc-step__title')).map(
      (title) => title.tagName,
    );

    expect(levelTwoTagNames).toEqual(['H2', 'H2', 'H2']);
  });

  it("should show each step's when and summary text", () => {
    const listItems = Array.from(element.querySelectorAll('ol.lc-timeline > li'));

    const timeFrameList = listItems.map((step) =>
      step.querySelector('.lc-step__when')?.textContent.trim(),
    );

    const summaryList = listItems.map((step) =>
      step.querySelector('.lc-step__summary')?.textContent.trim(),
    );

    expect(timeFrameList).toEqual(['2001 - 2005', '2006 - now', 'next stop']);
    expect(summaryList).toEqual(['Past summary.', 'Current summary.', 'Next summary.']);
  });
});
