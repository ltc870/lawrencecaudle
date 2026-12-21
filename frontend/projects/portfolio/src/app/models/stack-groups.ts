import type { StackGroup } from './stack-group';

export const stackGroups: readonly StackGroup[] = [
  {
    label: 'languages + frameworks',
    items: [
      {
        name: 'C#',
        state: 'regular',
      },
      {
        name: '.NET 10',
        state: 'regular',
      },
      {
        name: 'ASP.NET Core Web API',
        state: 'regular',
      },
      {
        name: 'EF Core',
        state: 'regular',
      },
      {
        name: 'LINQ',
        state: 'regular',
      },
      {
        name: 'TypeScript',
        state: 'regular',
      },
      {
        name: 'Angular',
        state: 'regular',
      },
      {
        name: 'C++',
        state: 'studying',
      },
    ],
  },
  {
    label: 'architecture + patterns',
    items: [
      {
        name: 'REST API design',
        state: 'regular',
      },
      {
        name: 'async/await',
        state: 'regular',
      },
      {
        name: 'Dependency injection',
        state: 'regular',
      },
      {
        name: 'OOP patterns in C#',
        state: 'regular',
      },
      {
        name: 'Parallelism',
        state: 'regular',
      },
    ],
  },
  {
    label: 'testing',
    items: [
      {
        name: 'xUnit',
        state: 'regular',
      },
      {
        name: 'Moq',
        state: 'regular',
      },
      {
        name: 'Unit testing',
        state: 'regular',
      },
      {
        name: 'Test doubles',
        state: 'regular',
      },
      {
        name: 'Vitest',
        state: 'regular',
      },
    ],
  },
  {
    label: 'tooling',
    items: [
      {
        name: 'Git',
        state: 'regular',
      },
      {
        name: 'Node.js',
        state: 'regular',
      },
      {
        name: 'Joplin',
        state: 'regular',
      },
      {
        name: 'Linux',
        state: 'regular',
      },
      {
        name: 'JetBrains Rider',
        state: 'regular',
      },
      {
        name: 'Visual Studio',
        state: 'regular',
      },
      {
        name: 'Visual Studio Code',
        state: 'regular',
      },
    ],
  },
];
