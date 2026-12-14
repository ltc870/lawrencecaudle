export type ProjectStatus = 'in-progress' | 'shipped';

export type TechKey =
  'csharp' | 'dotnet' | 'aspnet-core' | 'angular' | 'typescript' | 'react' | 'cpp' | 'markdown';

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly status: ProjectStatus;
  readonly featured: boolean;
  readonly tech: readonly TechKey[];
  readonly demoUrl?: string;
  readonly sourceUrl?: string;
  readonly heroImage?: string;
}
