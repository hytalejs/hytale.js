export type ApiBlogPost = {
  author: string;
  body: string;
  coverImage: ApiBlogPostCoverImage;
  createdAt: string;
  disableCfAutoplay: boolean;
  featured: boolean;
  previous: ApiBlogPost;
  publishedAt: string;
  publishedTo: string[];
  slug: string;
  tags: string[];
  title: string;
  __v: number;
  _id: string;
};

export type ApiBlogPostCoverImage = {
  attached: boolean;
  contentId: string;
  contentType: string;
  createdAt: string;
  mimeType: string;
  s3Key: string;
  variants: string[];
  __v: number;
  _id: string;
};
