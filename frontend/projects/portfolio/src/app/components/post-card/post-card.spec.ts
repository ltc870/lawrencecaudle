import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostCard } from './post-card';
import type { BlogPost } from '../../models/blog-post';

const testPost: BlogPost = {
  slug: 'async-await-in-aspnet-core',
  title: 'What async and await really do',
  excerpt: 'Learn async and await',
  publishedOn: '2027-01-12',
  readingMinutes: 7,
  tags: ['dotnet', 'async'],
};

describe('PostCard', () => {
  let component: PostCard;
  let fixture: ComponentFixture<PostCard>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PostCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('post', testPost);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the published date and reading time', () => {
    const metaLine = element.querySelector('.lc-meta');
    const timeElement = metaLine?.querySelector('time');
    const dateTime = timeElement?.getAttribute('datetime');
    const timeElementText = timeElement?.textContent.trim();
    const metaLineText = metaLine?.textContent.replace(/\s+/g, ' ').trim();
    const separatorHidden = metaLine?.querySelector('span')?.getAttribute('aria-hidden');

    expect(dateTime).toEqual(testPost.publishedOn);
    expect(timeElementText).toBe('Jan 12, 2027');
    expect(metaLineText).toBe('Jan 12, 2027 \u00b7 7 min read');
    expect(separatorHidden).toBe('true');
  });

  it('should link the title to the post in a new tab', () => {
    const titleLink = element.querySelector('h3')?.querySelector('.lc-post-card__link');
    const levelTwoHeading = element.querySelector('h2');
    const titleLinkHref = titleLink?.getAttribute('href');
    const titleLinkTarget = titleLink?.getAttribute('target');
    const titleLinkRel = titleLink?.getAttribute('rel');
    const titleLinkText = titleLink?.textContent.replace(/\s+/g, ' ').trim();

    expect(levelTwoHeading).toBeNull();
    expect(titleLinkHref).toBe('https://blog.lawrencecaudle.com/posts/async-await-in-aspnet-core');
    expect(titleLinkTarget).toBe('_blank');
    expect(titleLinkRel).toBe('noopener');
    expect(titleLinkText).toBe('What async and await really do (opens the blog in a new tab)');
  });

  it('should use an h2 when headingLevel is 2', async () => {
    fixture.componentRef.setInput('headingLevel', 2);
    await fixture.whenStable();

    const levelTwoHeading = element.querySelector('h2');
    const levelTwoHeadingClassList = levelTwoHeading?.classList;
    const levelTwoHeadingHref = levelTwoHeading
      ?.querySelector('.lc-post-card__link')
      ?.getAttribute('href');
    const levelThreeHeading = element.querySelector('h3');

    expect(levelTwoHeading).not.toBeNull();
    expect(levelTwoHeadingClassList).toContain('lc-post-card__title');
    expect(levelTwoHeadingHref).toBe(
      'https://blog.lawrencecaudle.com/posts/async-await-in-aspnet-core',
    );
    expect(levelThreeHeading).toBeNull();
  });

  it('should show the excerpt', () => {
    const excerptParagraph = element.querySelector('.lc-post-card__excerpt');
    const excerptParagraphText = excerptParagraph?.textContent.replace(/\s+/g, ' ').trim();
    const excerptCount = element.querySelectorAll('.lc-card .lc-post-card__excerpt').length;

    expect(excerptParagraphText).toBe(testPost.excerpt);
    expect(excerptCount).toBe(1);
    expect(excerptParagraph?.tagName).toBe('P');
  });

  it('should show only the first tag as a chip', () => {
    const tagChips = Array.from(element.querySelectorAll('.lc-chip'));
    const tagChip = element.querySelector('.lc-chip');
    const tagChipText = tagChip?.textContent.replace(/\s+/g, ' ').trim();
    const tagChipHiddenText = tagChip
      ?.querySelector('.lc-sr-only')
      ?.textContent.replace(/\s+/g, ' ');
    const tagChipHasStaticModifier = tagChip?.classList.contains('lc-chip--static');
    const tagChipHasSmModifier = tagChip?.classList.contains('lc-chip--sm');
    const foot = tagChip?.closest('.lc-post-card__foot');

    expect(tagChips.length).toBe(1);
    expect(tagChipText).toBe('Tag: dotnet');
    expect(tagChipHiddenText).toBe('Tag: ');
    expect(tagChipHasStaticModifier).toBe(true);
    expect(tagChipHasSmModifier).toBe(true);
    expect(foot).not.toBeNull();
  });

  it('should show no chip and keep Read when the post has no tags', async () => {
    const postWithoutTags: BlogPost = { ...testPost, tags: [] };
    fixture.componentRef.setInput('post', postWithoutTags);
    await fixture.whenStable();

    const chip = element.querySelector('.lc-chip');
    const foot = element.querySelector('.lc-post-card__foot');
    const readMore = foot?.querySelector('.lc-post-card__more');
    const readMoreText = readMore?.textContent.trim();
    const readMoreHidden = readMore?.getAttribute('aria-hidden');

    expect(chip).toBeNull();
    expect(foot?.children.length).toBe(1);
    expect(readMoreText).toBe('Read ->');
    expect(readMoreHidden).toBe('true');
  });
});
