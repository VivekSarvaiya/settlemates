import { AuthorAvatar } from "@/components/blog";
import Link from "next/link";
import type { AuthorBoxProps } from "./types";

export function AuthorBox({ author }: AuthorBoxProps) {
  return (
    <section
      aria-label="About the author"
      className="flex flex-col gap-4 rounded border border-border p-6 sm:flex-row"
    >
      <AuthorAvatar author={author} size="lg" />
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">Written by</p>
        <p className="text-base font-medium">
          {author.name},{" "}
          <span className="font-normal text-muted-foreground">
            {author.role}
          </span>
        </p>
        <p className="text-base text-muted-foreground">{author.bio}</p>
        {author.linkedIn && (
          <Link
            href={author.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 rounded text-sm text-primary-text underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="size-6"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
        )}
      </div>
    </section>
  );
}
