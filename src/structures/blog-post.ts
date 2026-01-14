import { Hytale } from '../hytale';
import { ApiBlogPost, ApiBlogPostCoverImage } from '../typings/hytale';
import { Base } from './base';

export class BlogPost extends Base {
  author?: string;
  body?: string;
  coverImage?: ApiBlogPostCoverImage;
  createdAt?: Date;
  disableCfAutoplay?: boolean;
  featured?: boolean;
  previous?: BlogPost;
  publishedAt?: Date;
  publishedTo?: string[];
  slug?: string;
  tags?: string[];
  title?: string;
  __v?: number;

  constructor(hytale: Hytale, data: Partial<ApiBlogPost>) {
    super(hytale, data._id!);

    this._patch(data);
  }

  _patch(data: Partial<ApiBlogPost>): void {
    if ('_id' in data) this.id = data._id!;
    if ('author' in data) this.author = data.author!;
    if ('body' in data) this.body = data.body!;
    if ('coverImage' in data) this.coverImage = data.coverImage!;
    if ('createdAt' in data) this.createdAt = new Date(data.createdAt!);
    if ('disableCfAutoplay' in data) this.disableCfAutoplay = data.disableCfAutoplay!;
    if ('featured' in data) this.featured = data.featured!;
    if ('previous' in data) this.previous = this.hytale.blogPosts._add(data.previous!);
    if ('publishedAt' in data) this.publishedAt = new Date(data.publishedAt!);
    if ('publishedTo' in data) this.publishedTo = data.publishedTo!;
    if ('slug' in data) this.slug = data.slug!;
    if ('tags' in data) this.tags = data.tags!;
    if ('title' in data) this.title = data.title!;
    if ('__v' in data) this.__v = data.__v!;
  }

  get partial(): boolean {
    return typeof this.author === 'undefined';
  }

  get url(): string | null {
    if (!this.publishedAt || !this.slug) return null;
    return `https://hytale.com/news/${this.publishedAt.getFullYear()}/${this.publishedAt.getMonth() + 1}/${this.slug}`;
  }
}
