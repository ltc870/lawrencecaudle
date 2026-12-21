import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Stack } from './stack';
import type { StackGroup } from '../../../models/stack-group';
import { ChangeDetectorRef } from '@angular/core';

const testGroups: readonly StackGroup[] = [
  {
    label: 'first group',
    items: [
      {
        name: 'Alpha',
        state: 'regular',
      },
      {
        name: 'Beta',
        state: 'studying',
      },
    ],
  },
  {
    label: 'second group',
    items: [
      {
        name: 'Gamma',
        state: 'regular',
      },
    ],
  },
  {
    label: 'third group',
    items: [
      {
        name: 'Delta',
        state: 'regular',
      },
    ],
  },
];

describe('Stack', () => {
  let component: Stack;
  let fixture: ComponentFixture<Stack>;
  let element: HTMLElement;

  async function showGroups(groups: readonly StackGroup[]): Promise<void> {
    Object.assign(component, { groups: groups });
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Stack],
    }).compileComponents();

    fixture = TestBed.createComponent(Stack);
    element = fixture.nativeElement as HTMLElement;
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should name the section with its heading', () => {
    const stackSection = element.querySelector('section');
    const stackSectionAriaLabelledby = stackSection?.getAttribute('aria-labelledby');
    const sectionHeader = element.querySelector(`#${stackSectionAriaLabelledby}`);
    const sectionHeaderTagName = sectionHeader?.tagName;
    const sectionHeaderText = sectionHeader?.textContent.trim();

    expect(stackSection).not.toBeNull();
    expect(sectionHeaderTagName).toBe('H2');
    expect(sectionHeaderText).toBe('What I work with');
  });

  it('should render one group per entry, in order, with its label', async () => {
    await showGroups(testGroups);
    const lcStackGroups = element.querySelectorAll('.lc-stack-group');
    const lcStackGroupsArray = Array.from(lcStackGroups);
    const groupLabels = lcStackGroupsArray.map((group) =>
      group.querySelector('.lc-stack-group__label')?.textContent.trim(),
    );
    const labelPrefixHidden = lcStackGroupsArray.map((group) =>
      group.querySelector('.lc-stack-group__label > span')?.getAttribute('aria-hidden'),
    );

    expect(lcStackGroups.length).toEqual(3);
    expect(groupLabels).toEqual(['// first group', '// second group', '// third group']);
    expect(labelPrefixHidden).toEqual(['true', 'true', 'true']);
  });

  it('should give each group an address from its position', async () => {
    const tenGroups: readonly StackGroup[] = [
      {
        label: 'first group',
        items: [
          {
            name: 'Alpha',
            state: 'regular',
          },
        ],
      },
      {
        label: 'second group',
        items: [
          {
            name: 'Bravo',
            state: 'regular',
          },
        ],
      },
      {
        label: 'third group',
        items: [
          {
            name: 'Charlie',
            state: 'regular',
          },
        ],
      },
      {
        label: 'fourth group',
        items: [
          {
            name: 'Delta',
            state: 'regular',
          },
        ],
      },
      {
        label: 'fifth group',
        items: [
          {
            name: 'Echo',
            state: 'regular',
          },
        ],
      },
      {
        label: 'sixth group',
        items: [
          {
            name: 'Foxtrot',
            state: 'regular',
          },
        ],
      },
      {
        label: 'seventh group',
        items: [
          {
            name: 'Golf',
            state: 'regular',
          },
        ],
      },
      {
        label: 'eighth group',
        items: [
          {
            name: 'Hotel',
            state: 'regular',
          },
        ],
      },
      {
        label: 'ninth group',
        items: [
          {
            name: 'India',
            state: 'regular',
          },
        ],
      },
      {
        label: 'tenth group',
        items: [
          {
            name: 'Julia',
            state: 'regular',
          },
        ],
      },
    ];

    await showGroups(tenGroups);
    const lcStackGroups = element.querySelectorAll('.lc-stack-group');
    const lcStackGroupsArray = Array.from(lcStackGroups);
    const groupAddresses = lcStackGroupsArray.map((group) =>
      group.querySelector('.lc-stack-group__address')?.textContent.trim(),
    );
    const addressHidden = lcStackGroupsArray.map((group) =>
      group.querySelector('.lc-stack-group__address')?.getAttribute('aria-hidden'),
    );

    expect(groupAddresses).toEqual([
      '0x01',
      '0x02',
      '0x03',
      '0x04',
      '0x05',
      '0x06',
      '0x07',
      '0x08',
      '0x09',
      '0x0A',
    ]);
    expect(addressHidden).toEqual([
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
    ]);
  });

  it('should render one chip per item, in order, as list items', async () => {
    await showGroups(testGroups);

    const groupElements = Array.from(element.querySelectorAll('.lc-stack-group'));
    const chipCounts = groupElements.map(
      (groupElement) => groupElement.querySelectorAll('ul.lc-chip-row > li').length,
    );
    const chips = Array.from(element.querySelectorAll('ul.lc-chip-row > li'));
    const chipTexts = chips.map((chip) => chip.textContent.replace(/\s+/g, ' ').trim());
    const chipHasBaseClasses = chips.map(
      (chip) => chip.classList.contains('lc-chip') && chip.classList.contains('lc-chip--static'),
    );

    expect(chipCounts).toEqual([2, 1, 1]);
    expect(chipTexts).toEqual(['Alpha', 'Beta (studying now)', 'Gamma', 'Delta']);
    expect(chipHasBaseClasses).toEqual([true, true, true, true]);
  });

  it('should mark only studying chips, for sight and for screen readers', async () => {
    await showGroups(testGroups);

    const chips = Array.from(element.querySelectorAll('ul.lc-chip-row > li'));
    const chipsHasStudyingClass = chips.map((chip) => chip.classList.contains('lc-chip--studying'));
    const hiddenTexts = chips.map((chip) => chip.querySelector('.lc-sr-only')?.textContent.trim());

    expect(chipsHasStudyingClass).toEqual([false, true, false, false]);
    expect(hiddenTexts).toEqual([undefined, '(studying now)', undefined, undefined]);
  });

  it('should hide the bar decoration and the legend from screen readers', () => {
    const barSide = element.querySelector('.lc-panel-bar > div');
    const legend = element.querySelector('.lc-stack-legend');
    const hiddenValues = [
      barSide?.getAttribute('aria-hidden'),
      legend?.getAttribute('aria-hidden'),
    ];
    const languageText = barSide?.querySelector('.lc-code__lang')?.textContent.trim();
    const fileText = barSide?.querySelector('.lc-panel-bar__file')?.textContent.trim();

    expect(hiddenValues).toEqual(['true', 'true']);
    expect(languageText).toBe('sys');
    expect(fileText).toBe('STACK.SYS');
  });

  it('should not render the section when there are no groups', async () => {
    await showGroups([]);

    const section = element.querySelector('section');
    const heading = element.querySelector('#stack-title');

    expect(section).toBeNull();
    expect(heading).toBeNull();
  });
});
