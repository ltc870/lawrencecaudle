import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NowState } from '../../../models/now-item';
import { nowItems, nowUpdated } from '../../../models/now-items';

@Component({
  imports: [RouterLink],
  selector: 'lc-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly nowItems = nowItems;
  protected readonly nowUpdated = nowUpdated;
  protected readonly stateLabels: Record<NowState, string> = {
    now: 'Now',
    ongoing: 'Ongoing',
    next: 'Next',
  };

  protected rowNumber(index: number): string {
    return `${(index + 1).toString().padStart(2, '0')}`;
  }
}
