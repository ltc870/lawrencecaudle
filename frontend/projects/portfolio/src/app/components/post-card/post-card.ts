import { Component, input, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import type { BlogPost } from '../../models/blog-post';
import { blogPostUrl } from '../../models/blog-urls';

@Component({
  imports: [DatePipe],
  selector: 'lc-post-card',
  styleUrl: './post-card.scss',
  templateUrl: './post-card.html',
})
export class PostCard {
  // inputs
  readonly post = input.required<BlogPost>();
  readonly headingLevel = input<2 | 3>(3);

  // computed
  protected readonly postUrl = computed(() => blogPostUrl(this.post().slug));

  protected readonly firstTag = computed<string | undefined>(() => this.post().tags[0]);
}
