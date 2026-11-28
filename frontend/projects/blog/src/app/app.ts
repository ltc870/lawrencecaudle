import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '@shared/components/nav/nav';
import { blogNavLinks } from './models/nav-links';

@Component({
  imports: [RouterOutlet, Nav],
  selector: 'lc-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly navLinks = blogNavLinks;

  // State
}
