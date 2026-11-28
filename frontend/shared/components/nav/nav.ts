import { Component, input, inject, DOCUMENT } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { NavLink } from '@shared/models/nav-link';
import { NgTemplateOutlet } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorRss } from '@ng-icons/phosphor-icons/regular';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterLink, NgTemplateOutlet, NgIcon],
  providers: [provideIcons({ phosphorRss })],
  selector: 'lc-nav',
  styleUrl: './nav.scss',
  templateUrl: './nav.html',
})
export class Nav {
  // Links
  readonly links = input.required<readonly NavLink[]>();

  // State
  private readonly document = inject(DOCUMENT);

  // Behavior
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main')?.focus();
  }

  protected revealFocusedLink(event: FocusEvent): void {
    const focusedElement = event.target;

    if (focusedElement instanceof HTMLElement && focusedElement.matches(':focus-visible')) {
      focusedElement.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }
}
