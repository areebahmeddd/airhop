import {
  getT,
  LANGUAGE_ORDER,
  LANGUAGES,
  localizedPath,
  type LanguageCode,
  type Translator,
} from "../i18n/index.ts";
import type { TranslationKey } from "../i18n/locales/types.ts";
import { BLOG_POSTS, postPath, type BlogPost } from "./blog.ts";
import { SITE_URL } from "./links.ts";

export const LAST_UPDATED = "2027-01-01";

interface BasePage {
  path: string;
  type: "website" | "article";
  noIndex?: boolean;
  translated?: boolean;
}

interface CatalogPage extends BasePage {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  breadcrumbKey?: TranslationKey;
}

export interface PostPage extends BasePage {
  post: BlogPost;
}

export type PageSeo = CatalogPage | PostPage;

export const SEO: Record<string, CatalogPage> = {
  "/": {
    path: "/",
    titleKey: "seo.home.title",
    descriptionKey: "seo.home.description",
    type: "website",
    translated: true,
  },
  "/architecture": {
    path: "/architecture",
    titleKey: "seo.architecture.title",
    descriptionKey: "seo.architecture.description",
    type: "article",
    breadcrumbKey: "seo.architecture.breadcrumb",
  },
  "/blog": {
    path: "/blog",
    titleKey: "seo.blog.title",
    descriptionKey: "page.blog.meta",
    type: "website",
    breadcrumbKey: "page.blog.title",
  },
  "/faq": {
    path: "/faq",
    titleKey: "seo.faq.title",
    descriptionKey: "seo.faq.description",
    type: "website",
    breadcrumbKey: "seo.faq.breadcrumb",
  },
  "/brand": {
    path: "/brand",
    titleKey: "seo.brand.title",
    descriptionKey: "seo.brand.description",
    type: "website",
    breadcrumbKey: "seo.brand.breadcrumb",
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    titleKey: "seo.privacy.title",
    descriptionKey: "seo.privacy.description",
    type: "website",
    breadcrumbKey: "seo.privacy.breadcrumb",
  },
  "/terms-of-service": {
    path: "/terms-of-service",
    titleKey: "seo.terms.title",
    descriptionKey: "seo.terms.description",
    type: "website",
    breadcrumbKey: "seo.terms.breadcrumb",
  },
};

export const NOT_FOUND_SEO: PageSeo = {
  path: "/404",
  titleKey: "seo.notfound.title",
  descriptionKey: "seo.notfound.description",
  type: "website",
  noIndex: true,
};

export const POST_PAGES: PostPage[] = BLOG_POSTS.map((post) => ({
  path: postPath(post),
  type: "article",
  post,
}));

export const PAGES: PageSeo[] = [...Object.values(SEO), ...POST_PAGES];

export function pageText(page: PageSeo, T: Translator) {
  return "post" in page
    ? {
        title: `${page.post.title} — Airhop`,
        description: page.post.description,
      }
    : { title: T(page.titleKey), description: T(page.descriptionKey) };
}

export function lastModified(page: PageSeo): string {
  return "post" in page ? (page.post.updated ?? page.post.date) : LAST_UPDATED;
}

export function canonicalUrl(language: LanguageCode, path: string): string {
  const localized = localizedPath(language, path);
  return localized === "/" ? SITE_URL : `${SITE_URL}${localized}`;
}

export function isIndexable(page: PageSeo, language: LanguageCode): boolean {
  return page.translated === true || language === "en";
}

export interface Alternate {
  hrefLang: string;
  href: string;
}

export function alternates(path: string): Alternate[] {
  const links = LANGUAGE_ORDER.map((code) => ({
    hrefLang: LANGUAGES[code].code,
    href: canonicalUrl(code, path),
  }));
  return [...links, { hrefLang: "x-default", href: canonicalUrl("en", path) }];
}

function breadcrumbs(page: PageSeo, T: Translator) {
  if ("post" in page) {
    return [
      { name: T("page.blog.title"), path: "/blog" },
      { name: page.post.title, path: page.path },
    ];
  }
  return page.breadcrumbKey
    ? [{ name: T(page.breadcrumbKey), path: page.path }]
    : [];
}

export function breadcrumbSchema(page: PageSeo, language: LanguageCode) {
  const T = getT(language);
  const trail = breadcrumbs(page, T);
  if (trail.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: T("seo.breadcrumb.home"), path: "/" },
      ...trail,
    ].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: canonicalUrl(language, path),
    })),
  };
}
