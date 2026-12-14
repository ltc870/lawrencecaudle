import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { SelectedProjects } from './selected-projects/selected-projects';

@Component({
  imports: [Hero, SelectedProjects],
  selector: 'lc-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
