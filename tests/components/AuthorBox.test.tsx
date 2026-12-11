import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthorBox } from "@/app/(marketing)/blog/[slug]/_components";
import { AUTHORS } from "@/content/authors";

describe("AuthorBox", () => {
  it("shows the author's details and LinkedIn link", () => {
    render(<AuthorBox author={AUTHORS.founder} />);

    const card = screen.getByRole("region", { name: "About the author" });
    expect(card).toHaveTextContent("Rupesh");
    expect(card).toHaveTextContent("Founder of Krishna Finance");
    expect(card).toHaveTextContent("financial advisor");
    const linkedIn = screen.getByRole("link");
    expect(linkedIn).toHaveAttribute("href", AUTHORS.founder.linkedIn);
    expect(linkedIn).toHaveAttribute("target", "_blank");
    expect(linkedIn).toHaveAttribute("rel", "noopener noreferrer");
  });
});
