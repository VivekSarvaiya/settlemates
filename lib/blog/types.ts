import type { z } from "zod";
import type { postMetaSchema } from "./schema";

export interface Author {
  name: string;
  role: string;
  bio: string;
  linkedIn?: string;
  image?: string;
}

export type PostMeta = z.output<typeof postMetaSchema>;
export type PostMetaInput = z.input<typeof postMetaSchema>;

export interface PostHeading {
  depth: 2 | 3;
  text: string;
  id: string;
}

export interface PostSummary {
  slug: string;
  meta: PostMeta;
  headings: PostHeading[];
  wordCount: number;
  readingMinutes: number;
}
