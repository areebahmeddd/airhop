import AuthorAvatar from "@/components/ui/AuthorAvatar";
import BackLink from "@/components/ui/BackLink";
import EnglishContent from "@/components/ui/EnglishContent";
import Markdown from "@/components/ui/Markdown";
import TagList from "@/components/ui/TagList";
import TextLink from "@/components/ui/TextLink";
import { useSEO } from "@/hooks/useSEO";
import { formatDate, useT } from "@/i18n";
import type { BlogPost } from "@/lib/blog";
import { AUTHOR_NAME, AUTHOR_URL } from "@/lib/links";
import type { MarkdownModule } from "@/lib/markdown";
import { canonicalUrl, POST_PAGES, type PostPage } from "@/lib/seo";
import NotFoundPage from "@/pages/NotFoundPage";
import { use, useMemo } from "react";
import { useParams } from "react-router-dom";

const LOADERS = import.meta.glob<MarkdownModule>("../content/blog/*/post.md");

const loaded = new Map<string, Promise<MarkdownModule>>();

function loadPost(slug: string): Promise<MarkdownModule> {
  let post = loaded.get(slug);
  if (!post) {
    post = LOADERS[`../content/blog/${slug}/post.md`]();
    loaded.set(slug, post);
  }
  return post;
}

function postSchema(post: BlogPost, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.tags,
    author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
    url: canonicalUrl("en", path),
    inLanguage: "en",
  };
}

function Byline({ post }: { post: BlogPost }) {
  return (
    <div className="mt-6 flex items-center gap-3 border-b border-line pb-8">
      <AuthorAvatar />
      <div className="text-sm">
        <p className="font-medium">
          <TextLink href={AUTHOR_URL}>{AUTHOR_NAME}</TextLink>
        </p>
        <p className="mt-0.5 text-[13px] text-mute">
          <time dateTime={post.date}>{formatDate("en", post.date)}</time>
          {post.updated ? (
            <>
              {" · Updated "}
              <time dateTime={post.updated}>
                {formatDate("en", post.updated)}
              </time>
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}

function Post({ page }: { page: PostPage }) {
  const T = useT();
  const { post, path } = page;
  const { nodes, images } = use(loadPost(post.slug));
  const schema = useMemo(
    () => JSON.stringify(postSchema(post, path)).replace(/</g, "\\u003c"),
    [post, path],
  );

  useSEO(page);

  return (
    <main id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
      <div className="mx-auto max-w-2xl px-6 py-16">
        <BackLink to="/blog/" label={T("page.blog.back")} />

        <EnglishContent className="mt-6">
          <article>
            <header>
              <TagList tags={post.tags} />
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
                {post.title}
              </h1>
              <Byline post={post} />
            </header>
            <div className="mt-8">
              <Markdown nodes={nodes} images={images} />
            </div>
          </article>
        </EnglishContent>

        <div className="mt-14 border-t border-line pt-6">
          <BackLink to="/blog/" label={T("page.blog.back")} />
        </div>
      </div>
    </main>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const page = POST_PAGES.find(({ post }) => post.slug === slug);

  return page ? <Post key={slug} page={page} /> : <NotFoundPage />;
}
