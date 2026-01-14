import { ApiClient } from './api/client';
import { BlogPostManager } from './managers/blog-post-manager';

export class Hytale {
  public api = new ApiClient();
  public blogPosts = new BlogPostManager(this);
}
