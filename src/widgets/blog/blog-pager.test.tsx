import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { BlogPost } from "@/content/blog";
import { renderWithRouter } from "@/test/render-with-router";
import { BlogPager } from "./blog-pager";

const post = (slug: string) => ({ slug, frontmatter: { title: `Post ${slug}` } }) as BlogPost;
// Newest first, as in the blog registry.
const list = [post("new"), post("mid"), post("old")];

describe("BlogPager", () => {
  it("links the older post as previous and the newer post as next", async () => {
    await renderWithRouter(() => <BlogPager posts={list} slug="mid" />);
    expect(
      await screen.findByRole("link", { name: /previous article.*post old/i }),
    ).toHaveAttribute("href", "/blog/old");
    expect(screen.getByRole("link", { name: /next article.*post new/i })).toHaveAttribute(
      "href",
      "/blog/new",
    );
  });

  it("omits the missing side at the ends", async () => {
    await renderWithRouter(() => <BlogPager posts={list} slug="new" />);
    await screen.findByRole("link", { name: /previous article/i });
    expect(screen.queryByRole("link", { name: /next article/i })).toBeNull();
  });

  it("renders nothing when there is no other article", async () => {
    await renderWithRouter(() => <BlogPager posts={[post("only")]} slug="only" />);
    expect(screen.queryByRole("navigation", { name: /more articles/i })).toBeNull();
  });
});
