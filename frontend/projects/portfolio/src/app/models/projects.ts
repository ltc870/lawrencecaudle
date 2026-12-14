import { Project } from './project';

export const projects: readonly Project[] = [
  {
    slug: 'dsa-textbook',
    title: 'Phase 1 DSA textbook',
    summary:
      'A data structures and algorithms textbook in C#, with an interactive React app for Big O, arrays and hash maps, and stacks and queues.',
    status: 'in-progress',
    featured: true,
    tech: ['csharp', 'react'],
  },
  {
    slug: 'cpp-curriculum',
    title: 'C++ self-study curriculum',
    summary:
      'A C++ curriculum written for an experienced C# developer, output as Obsidian notes, GitHub markdown and Word documents.',
    status: 'in-progress',
    featured: true,
    tech: ['cpp', 'markdown'],
  },
  {
    slug: 'blog',
    title: 'blog.lawrencecaudle.com',
    summary:
      'My blog: an Angular front end on a .NET API and database, sharing one design system with this site.',
    status: 'in-progress',
    featured: true,
    tech: ['angular', 'typescript', 'dotnet'],
    sourceUrl: 'https://github.com/ltc870/lawrencecaudle',
  },
];
