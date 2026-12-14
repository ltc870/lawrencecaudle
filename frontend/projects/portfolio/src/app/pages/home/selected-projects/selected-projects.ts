import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { ProjectCard } from '../../../components/project-card/project-card';
import { projects } from '../../../models/projects';
import { RouteNavLink } from '@shared/models/nav-link';
import { Project } from '../../../models/project';

const maximumFeaturedProjects = 3;

export function selectFeaturedProjects(allProjects: readonly Project[]): readonly Project[] {
  return allProjects
    .filter((project) => project.featured === true)
    .slice(0, maximumFeaturedProjects);
}

@Component({
  imports: [SectionHeader, ProjectCard],
  selector: 'lc-selected-projects',
  styleUrl: './selected-projects.scss',
  templateUrl: './selected-projects.html',
})
export class SelectedProjects {
  readonly featuredProjects: readonly Project[] = selectFeaturedProjects(projects);

  viewAllAction: RouteNavLink = {
    kind: 'route',
    path: '/projects',
    label: 'View all projects ->',
  };
}
