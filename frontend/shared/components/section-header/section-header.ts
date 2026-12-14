import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { NavLink } from '@shared/models/nav-link';

@Component({
  imports: [RouterLink],
  selector: 'lc-section-header',
  styleUrl: './section-header.scss',
  templateUrl: './section-header.html',
})
export class SectionHeader {
  label = input.required<string>();
  heading = input.required<string>();
  headingId = input.required<string>();
  lead = input<string>();
  action = input<NavLink>();
}
