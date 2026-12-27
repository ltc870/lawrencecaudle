export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly publishedOn: string; // format is YYYY-MM-DD
  readonly readingMinutes: number;
  readonly tags: readonly string[];
  readonly heroImage?: string;
}
