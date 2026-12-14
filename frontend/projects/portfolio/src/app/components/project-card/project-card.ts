import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, ProjectStatus, TechKey } from '../../models/project';
import { techLabels } from '../../models/tech-labels';

@Component({
  imports: [RouterLink],
  selector: 'lc-project-card',
  styleUrl: './project-card.scss',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  project = input.required<Project>();
  headingLevel = input<2 | 3>(3);
  techLabels: Record<TechKey, string> = techLabels;
  statusLabels: Record<ProjectStatus, string> = {
    'in-progress': 'In progress',
    shipped: 'Shipped',
  };
  statusClasses: Record<ProjectStatus, string> = {
    'in-progress': 'lc-status--progress',
    shipped: 'lc-status--published',
  };
}
