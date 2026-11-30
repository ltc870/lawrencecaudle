import { NowItem } from './now-item';

export const nowItems: readonly NowItem[] = [
  {
    title: 'Phase 1 DSA textbook',
    detail: 'C# lessons + interactive React app. Big O, arrays and hash maps, stacks and queues.',
    state: 'now',
  },
  {
    title: 'blog.lawrencecaudle.com',
    detail: 'Angular front end on a .NET Web API, sharing one design system with this site.',
    state: 'ongoing',
  },
  {
    title: 'C++ self-study curriculum',
    detail: 'Systems-language study, written out as Obsidian, GitHub markdown and .docx.',
    state: 'ongoing',
  },
  {
    title: 'Roadmap phase 2: memory and runtime',
    detail: 'Queued after Phase 1 DSA wraps.',
    state: 'next',
  },
];

export const nowUpdated = '[DATE]';
