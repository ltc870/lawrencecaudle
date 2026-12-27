import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LatestPosts, selectLatestPosts } from './latest-posts';
import type { BlogPost } from '../../../models/blog-post';
import { ChangeDetectorRef } from '@angular/core';

function postFrom(slug: string, publishedOn: string): BlogPost {
  return {
    slug,
    title: 'example title',
    excerpt: 'example excerpt',
    publishedOn,
    readingMinutes: 5,
    tags: [],
  };
}

const threePosts: readonly BlogPost[] = [
  postFrom('november-2026', '2026-11-03'),
  postFrom('january-2027', '2027-01-12'),
  postFrom('december-2026', '2026-12-29'),
];

describe('LatestPosts', () => {
  let component: LatestPosts;
  let fixture: ComponentFixture<LatestPosts>;
  let element: HTMLElement;

  async function showPosts(posts: readonly BlogPost[]): Promise<void> {
    Object.assign(component, { posts });
    fixture.componentRef.injector.get(ChangeDetectorRef).markForCheck();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestPosts],
    }).compileComponents();

    fixture = TestBed.createComponent(LatestPosts);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should sort newest first', () => {
    const postOne: BlogPost = postFrom('november-2026', '2026-11-03');
    const postTwo: BlogPost = postFrom('january-2027', '2027-01-12');
    const postThree: BlogPost = postFrom('december-2026', '2026-12-29');

    const blogPosts: BlogPost[] = [postOne, postTwo, postThree];

    const orderedSlugs = selectLatestPosts(blogPosts).map((post) => post.slug);

    expect(orderedSlugs).toEqual(['january-2027', 'december-2026', 'november-2026']);
  });

  it('should keep at most three posts', () => {
    const postOne: BlogPost = postFrom('november-2026', '2026-11-03');
    const postTwo: BlogPost = postFrom('january-2027', '2027-01-12');
    const postThree: BlogPost = postFrom('december-2026', '2026-12-29');
    const postFour: BlogPost = postFrom('september-2026', '2026-09-15');
    const postFive: BlogPost = postFrom('may-2026', '2026-05-20');

    const blogPosts: BlogPost[] = [postFour, postThree, postTwo, postOne, postFive];
    const blogPostsShortList: BlogPost[] = [postOne, postFour];

    const orderedSlugs = selectLatestPosts(blogPosts).map((post) => post.slug);
    const shortListOrdered = selectLatestPosts(blogPostsShortList).map((post) => post.slug);

    expect(orderedSlugs).toEqual(['january-2027', 'december-2026', 'november-2026']);
    expect(shortListOrdered).toEqual(['november-2026', 'september-2026']);
  });

  it('should name the section by its h2', async () => {
    await showPosts(threePosts);

    const section = element.querySelector('section');
    const sectionAriaLabelledBy = section?.getAttribute('aria-labelledby');
    const heading = section?.querySelector('h2');
    const headingId = heading?.getAttribute('id');
    const headingText = heading?.textContent.trim();

    expect(sectionAriaLabelledBy).toBe('blog-title');
    expect(headingId).toBe('blog-title');
    expect(headingText).toBe('Still learning, in public');
  });

  it('should link the header action to the blog in a new tab', async () => {
    await showPosts(threePosts);

    const blogAction = element
      .querySelector('lc-section-header')
      ?.querySelector('.lc-sec-head__action');
    const blogActionHref = blogAction?.getAttribute('href');
    const blogActionTarget = blogAction?.getAttribute('target');
    const blogActionRel = blogAction?.getAttribute('rel');
    const blogActionText = blogAction?.textContent.replace(/\s+/g, ' ').trim();

    expect(blogActionHref).toBe('https://blog.lawrencecaudle.com');
    expect(blogActionTarget).toBe('_blank');
    expect(blogActionRel).toBe('noopener');
    expect(blogActionText).toBe('Read the blog -> (external site, opens in a new tab)');
  });

  it('should show one card per post, in order', async () => {
    await showPosts(threePosts);

    const grid = element.querySelector('.lc-grid-3');
    const cards = Array.from(grid?.children ?? []);
    const cardsTagName = cards.map((card) => card.tagName);
    const cardsHref = cards.map((card) =>
      card.querySelector('.lc-post-card__title > a')?.getAttribute('href'),
    );
    const gridHeadings = Array.from(grid?.querySelectorAll('.lc-post-card__title') ?? []).map(
      (elements) => elements.tagName,
    );

    expect(cards.length).toBe(3);
    expect(cardsTagName).toEqual(['LC-POST-CARD', 'LC-POST-CARD', 'LC-POST-CARD']);
    expect(cardsHref).toEqual([
      'https://blog.lawrencecaudle.com/posts/november-2026',
      'https://blog.lawrencecaudle.com/posts/january-2027',
      'https://blog.lawrencecaudle.com/posts/december-2026',
    ]);
    expect(gridHeadings).toEqual(['H3', 'H3', 'H3']);
  });

  it('should not render the section when there are no posts', async () => {
    await showPosts(threePosts);
    await showPosts([]);

    const section = element.querySelector('section');

    expect(section).toBeNull();
    expect(element?.children.length).toBe(0);
  });
});
