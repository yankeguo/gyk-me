import type { ReactNode } from "react";
import { Link, type MetaArgs } from "react-router";

import { posts, type Post } from "~/content/posts";
import { formatDate } from "~/lib/format-date";
import { localeFromPathname, localizePath, siteName } from "~/lib/i18n";
import { documentMeta } from "~/lib/meta";
import { useLocale, useTranslate } from "~/lib/use-i18n";

/** `meta` for a post route. The same function serves both locales. */
export function postMeta(post: Post) {
  return ({ location }: MetaArgs) => {
    const { title, summary } =
      post.locales[localeFromPathname(location.pathname)];

    return documentMeta({
      title: `${title} — ${siteName}`,
      description: summary,
      type: "article",
      published: post.date,
    });
  };
}

function PostPager({ slug }: { slug: string }) {
  const locale = useLocale();
  const t = useTranslate();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index === -1) return null;

  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index < posts.length - 1 ? posts[index + 1] : undefined;
  if (!newer && !older) return null;

  return (
    <nav
      aria-label={t("home.writing")}
      className="border-border/75 mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
    >
      {newer ? (
        <Link
          to={localizePath(`/posts/${newer.slug}`, locale)}
          className="group flex flex-col items-start gap-1 rounded-sm py-1 transition-colors"
        >
          <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
            ← {t("post.newer")}
          </span>
          <span className="font-heading group-hover:text-primary text-[0.9375rem] leading-snug font-medium tracking-tight transition-colors">
            {newer.locales[locale].title}
          </span>
        </Link>
      ) : null}
      {older ? (
        <Link
          to={localizePath(`/posts/${older.slug}`, locale)}
          className="group flex flex-col items-start gap-1 rounded-sm py-1 transition-colors sm:col-start-2 sm:items-end sm:text-right"
        >
          <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
            {t("post.older")} →
          </span>
          <span className="font-heading group-hover:text-primary text-[0.9375rem] leading-snug font-medium tracking-tight transition-colors">
            {older.locales[locale].title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

/**
 * The article shell — title, date, summary, prose — shared by every post.
 * `children` is the footnote, which belongs to the route rather than to the
 * shell: a post's links are its own.
 */
export function PostArticle({
  post,
  children,
}: {
  post: Post;
  children?: ReactNode;
}) {
  const locale = useLocale();
  const { title, summary } = post.locales[locale];
  const Body = post.Body[locale];

  return (
    <article className="mx-auto max-w-[44rem] px-5 pt-8 pb-20 sm:px-6 sm:pt-12">
      <div className="mb-7">
        <PostBackLink />
      </div>

      <header className="border-border/75 flex flex-col gap-3.5 border-b pb-8">
        <time
          dateTime={post.date}
          className="text-muted-foreground font-mono text-xs tracking-wide tabular-nums"
        >
          {formatDate(post.date, locale)}
        </time>
        <h1 className="font-heading text-3xl leading-[1.18] font-medium tracking-tight text-balance sm:text-[2.25rem]">
          {title}
        </h1>
        <p className="text-muted-foreground w-full text-[1.03125rem] leading-relaxed text-pretty">
          {summary}
        </p>
      </header>

      <div className="post mt-10">
        <Body />
      </div>

      <PostPager slug={post.slug} />

      {children ? (
        <footer className="border-border/75 mt-8 border-t pt-6">
          {children}
        </footer>
      ) : null}
    </article>
  );
}

/** The way back to the index, under the prose. */
export function PostBackLink() {
  const locale = useLocale();
  const t = useTranslate();

  return (
    <Link
      to={localizePath("/", locale)}
      className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 font-mono text-xs tracking-wide transition-colors"
    >
      <span aria-hidden="true">←</span>
      <span>{t("post.back")}</span>
    </Link>
  );
}

/**
 * Where a post's factual claims can be checked. Sits under the back link,
 * quieter than the prose, because it is a footnote and not an argument.
 */
export function PostSources({ children }: { children: ReactNode }) {
  return (
    <p className="text-muted-foreground [&_a]:text-primary [&_a]:decoration-primary/40 [&_a]:hover:decoration-primary mt-4 text-xs leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors">
      {children}
    </p>
  );
}
