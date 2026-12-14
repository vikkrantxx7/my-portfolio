import { describe, expect, it } from "vitest";
import { blogPosts, blogTags, filterPostsByTag, findPost, validateBlogFrontmatter } from "./blog";

describe("blog content", () => {
  it("registers the MSW post with valid frontmatter and a cover", () => {
    const post = findPost("ship-faster-with-msw");
    expect(post?.frontmatter.title).toBe("Ship faster with MSW");
    expect(post?.frontmatter.tags).toEqual(["React", "Testing", "MSW"]);
    expect(post?.cover.url).toMatch(/^\/__l5e\/assets-v1\//);
    for (const p of blogPosts) expect(validateBlogFrontmatter(p.frontmatter)).toEqual([]);
  });

  it("registers the Jotai post with valid frontmatter and a cover", () => {
    const post = findPost("jotai-atomic-state");
    expect(post?.frontmatter.title).toBe("Cut React re-renders with Jotai atoms");
    expect(post?.frontmatter.tags).toEqual(["React", "Performance", "Jotai"]);
    expect(post?.cover.url).toMatch(/^\/__l5e\/assets-v1\//);
    expect(post?.cover.ogUrl).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("registers the lazy-loading forms post with valid frontmatter and a cover", () => {
    const post = findPost("lazy-loading-forms");
    expect(post?.frontmatter.title).toBe("Lazy-load long forms with Intersection Observer");
    expect(post?.frontmatter.tags).toEqual([
      "React",
      "Performance",
      "Forms",
      "Intersection Observer",
    ]);
    expect(post?.cover.url).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("registers the two-tier caching post with valid frontmatter and a cover", () => {
    const post = findPost("two-tier-caching");
    expect(post?.frontmatter.title).toBe("Stop API waterfalls with a two-tier cache");
    expect(post?.frontmatter.tags).toEqual(["React", "Performance", "React Query", "Caching"]);
    expect(post?.cover.url).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("rejects frontmatter missing a title, bad date or no tags", () => {
    const errors = validateBlogFrontmatter({
      title: "",
      description: "d",
      publishedAt: "yesterday",
      readingMinutes: 0,
      tags: [],
    });
    expect(errors).toHaveLength(4);
  });

  it("lists posts newest first", () => {
    const dates = blogPosts.map((p) => p.frontmatter.publishedAt);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("filters by tag case-insensitively and returns all for no tag", () => {
    expect(filterPostsByTag(blogPosts, "testing").map((p) => p.slug)).toContain(
      "ship-faster-with-msw",
    );
    expect(filterPostsByTag(blogPosts, "rust")).toEqual([]);
    expect(filterPostsByTag(blogPosts, "")).toEqual(blogPosts);
  });

  it("collects unique sorted tags", () => {
    expect(blogTags(blogPosts)).toEqual([
      "Caching",
      "Forms",
      "Intersection Observer",
      "Jotai",
      "MSW",
      "Performance",
      "React",
      "React Query",
      "Testing",
    ]);
  });

  it("returns undefined for unknown slugs", () => {
    expect(findPost("nope")).toBeUndefined();
  });
});
