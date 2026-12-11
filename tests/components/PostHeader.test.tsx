import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostHeader } from "@/app/(marketing)/blog/[slug]/_components";
import { AUTHORS } from "@/content/authors";
import { buildPost } from "@/tests/fixtures/blog";

describe("PostHeader", () => {
  it("renders the post tags when the post has them", () => {
    render(
      <PostHeader
        post={buildPost({
          meta: {
            tags: ["Saving money", "Budgeting", "Expense tracking", "Flatmates", "Trips"],
          },
        })}
        author={AUTHORS.founder}
      />,
    );

    const tags = screen.getByLabelText("Post tags");
    expect(tags).toHaveTextContent("Saving money");
    expect(tags).toHaveTextContent("Expense tracking");
    expect(tags).toHaveTextContent("Trips");
  });

  it("omits the tag list for posts without tags", () => {
    render(<PostHeader post={buildPost()} author={AUTHORS.founder} />);
    expect(screen.queryByLabelText("Post tags")).not.toBeInTheDocument();
  });
});
