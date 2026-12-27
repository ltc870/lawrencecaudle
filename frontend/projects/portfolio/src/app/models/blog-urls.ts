export const blogUrl = 'https://blog.lawrencecaudle.com';

export function blogPostUrl(slug: string): string {
  return `${blogUrl}/posts/${slug}`;
}
