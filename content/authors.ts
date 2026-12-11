import type { Author } from "@/lib/blog/types";

// Replace the LinkedIn placeholder with the real profile before publishing.
export const AUTHORS = {
  founder: {
    name: "Rupesh",
    role: "Founder of Krishna Finance",
    bio: "Rupesh is a financial advisor who helps individuals and families make confident decisions about budgeting, saving, borrowing and planning ahead. He writes plain-language guides that turn everyday money questions into practical steps.",
    linkedIn: "https://www.linkedin.com/in/rupesh-sarvaiya-464385119/",
    image: "/authors/rupesh.svg",
  },
} as const satisfies Record<string, Author>;

export type AuthorId = keyof typeof AUTHORS;

export const AUTHOR_IDS = Object.keys(AUTHORS) as [AuthorId, ...AuthorId[]];
