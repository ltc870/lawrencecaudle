import { Component, input } from '@angular/core';
import type { JourneyState, JourneyStep } from '../../models/journey-step';

@Component({
  imports: [],
  selector: 'lc-journey-timeline',
  styleUrl: './journey-timeline.scss',
  templateUrl: './journey-timeline.html',
})
export class JourneyTimeline {
  // inputs
  readonly steps = input.required<readonly JourneyStep[]>();
  readonly headingLevel = input<2 | 3>(3);

  // helpers
  protected stepNumber(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }

  protected readonly stateClasses: Record<JourneyState, string> = {
    past: 'lc-step--past',
    now: 'lc-step--now',
    next: 'lc-step--next',
  };
}
