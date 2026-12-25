import AuthorAvatar from "@/components/ui/AuthorAvatar";
import EnglishContent from "@/components/ui/EnglishContent";
import PageHeader from "@/components/ui/PageHeader";
import TagList from "@/components/ui/TagList";
import { useSEO } from "@/hooks/useSEO";
import { formatDate, useT } from "@/i18n";
import { BLOG_POSTS, postPath } from "@/lib/blog";
import { AUTHOR_NAME } from "@/lib/links";
import { SEO } from "@/lib/seo";
import { Link } from "react-router-dom";

export default function BlogPage() {
  const T = useT();

  useSEO(SEO["/blog"]);

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="mx-auto max-w-2xl px-6 py-16">
        <PageHeader
          eyebrow={T("footer.group.resources")}
          title={T("page.blog.title")}
          meta={T("page.blog.meta")}
        />

        <EnglishContent className="mt-14">
          <ul className="divide-y divide-line border-y border-line">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <Link
                  to={`${postPath(post)}/`}
                  className="group block py-10 sm:py-12"
                >
                  <TagList tags={post.tags} />
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-balance text-ink underline-offset-4 group-hover:underline group-active:text-secondary sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-secondary">
                    {post.description}
                  </p>
                  <div className="mt-6 flex items-center gap-3 text-sm">
                    <AuthorAvatar />
                    <span className="font-medium text-ink">{AUTHOR_NAME}</span>
                    <time
                      dateTime={post.date}
                      className="ms-auto text-[13px] text-mute"
                    >
                      {formatDate("en", post.date)}
                    </time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </EnglishContent>
      </div>
    </main>
  );
}
