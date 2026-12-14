import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/content/blog";
import { adjacentPosts } from "./blog-dock";

const cardCls =
  "group flex flex-col gap-1 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Footer pager in reading order: the registry is newest first, so previous is the older post. */
export function BlogPager({ posts, slug }: { posts: BlogPost[]; slug: string }) {
  const { newer, older } = adjacentPosts(posts, slug);
  if (!newer && !older) return null;
  return (
    <nav
      aria-label="More articles"
      className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
    >
      {older ? (
        <Link to="/blog/$slug" params={{ slug: older.slug }} className={cardCls}>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <ArrowLeft className="size-3" aria-hidden="true" />
            Previous article
          </span>
          <span className="font-medium text-foreground group-hover:text-primary">
            {older.frontmatter.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {newer && (
        <Link
          to="/blog/$slug"
          params={{ slug: newer.slug }}
          className={`${cardCls} sm:items-end sm:text-right`}
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            Next article
            <ArrowRight className="size-3" aria-hidden="true" />
          </span>
          <span className="font-medium text-foreground group-hover:text-primary">
            {newer.frontmatter.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
