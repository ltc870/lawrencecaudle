import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { JourneyTimeline } from '../../../components/journey-timeline/journey-timeline';
import type { NavLink } from '@shared/models/nav-link';
import { journeySteps } from '../../../models/journey-steps';

@Component({
  imports: [SectionHeader, JourneyTimeline],
  selector: 'lc-journey',
  styleUrl: './journey.scss',
  templateUrl: './journey.html',
})
export class Journey {
  readonly steps = journeySteps;
  readonly moreAboutMeAction: NavLink = {
    kind: 'route',
    path: '/about',
    label: 'More about me ->',
  };
}
