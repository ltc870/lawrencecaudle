import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { PostCard } from '../../../components/post-card/post-card';
import { latestPosts } from '../../../models/latest-posts';
import { blogUrl } from '../../../models/blog-urls';
import type { NavLink } from '@shared/models/nav-link';
import type { BlogPost } from '../../../models/blog-post';

export const maximumLatestPosts = 3;

export function selectLatestPosts(allPosts: readonly BlogPost[]): readonly BlogPost[] {
  const allPostsSorted = [...allPosts].sort((firstPost, secondPost) => {
    const firstDate = firstPost.publishedOn;
    const secondDate = secondPost.publishedOn;
    return secondDate.localeCompare(firstDate);
  });

  return allPostsSorted.slice(0, maximumLatestPosts);
}

@Component({
  imports: [SectionHeader, PostCard],
  selector: 'lc-latest-posts',
  styleUrl: './latest-posts.scss',
  templateUrl: './latest-posts.html',
})
export class LatestPosts {
  readonly posts: readonly BlogPost[] = selectLatestPosts(latestPosts);

  readonly readTheBlogAction: NavLink = {
    kind: 'external',
    url: blogUrl,
    label: 'Read the blog ->',
  };
}
