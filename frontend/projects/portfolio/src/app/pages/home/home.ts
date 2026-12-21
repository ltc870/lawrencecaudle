import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { SelectedProjects } from './selected-projects/selected-projects';
import { Journey } from './journey/journey';
import { Stack } from './stack/stack';

@Component({
  imports: [Hero, SelectedProjects, Journey, Stack],
  selector: 'lc-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
