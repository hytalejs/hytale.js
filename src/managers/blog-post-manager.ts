import { Collection } from '@discordjs/collection';
import { Hytale } from '../hytale';
import { BlogPost } from '../structures/blog-post';
import { ApiBlogPost } from '../typings/hytale';
import { CachedManager } from './cached-manager';

export class BlogPostManager extends CachedManager<BlogPost, ApiBlogPost> {
  constructor(hytale: Hytale) {
    super(hytale, BlogPost);
  }

  public resolveId(blogPost: BlogPost | string): string {
    if (blogPost instanceof BlogPost) return blogPost.id;
    return blogPost;
  }

  async fetchBySlug(slug: string, force = false): Promise<BlogPost> {
    return this._fetchBySlug(slug, force);
  }

  async fetchPublished(limit: number = 10): Promise<Collection<string, BlogPost>> {
    return this._fetchManyPublished(limit);
  }

  protected async _fetchBySlug(slug: string, force = false): Promise<BlogPost> {
    if (!force) {
      const existing = this.cache.find((post) => post.slug === slug);
      if (existing && !existing.partial) return existing;
    }

    const response = await this.hytale.api.get<ApiBlogPost>(`/blog/post/slug/${slug}`);
    return this._add(response.data);
  }

  protected async _fetchManyPublished(limit: number = 10): Promise<Collection<string, BlogPost>> {
    const response = await this.hytale.api.get<ApiBlogPost[]>('/blog/post/published', {
      query: {
        limit: limit.toString(),
      },
    });

    const collection = new Collection<string, BlogPost>();
    for (const blogPost of response.data) {
      const post = this._add(blogPost);

      collection.set(post.id, post);
    }

    return collection;
  }
}
