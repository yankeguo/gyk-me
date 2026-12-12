import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link, type MetaArgs } from "react-router";

import { coverDimensions, posts, type Post } from "~/content/posts";
import { formatDate } from "~/lib/format-date";
import {
  formatReadingTime,
  localeFromPathname,
  localizePath,
  siteName,
} from "~/lib/i18n";
import { documentMeta } from "~/lib/meta";
import { useLocale, useTranslate } from "~/lib/use-i18n";

/** `meta` for a post route. The same function serves both locales. */
export function postMeta(post: Post) {
  return ({ location }: MetaArgs) => {
    const locale = localeFromPathname(location.pathname);
    const { title, summary, coverAlt } = post.locales[locale];

    return documentMeta({
      title: `${title} — ${siteName}`,
      description: summary,
      type: "article",
      published: post.date,
      image: post.cover,
      imageAlt: coverAlt,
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
    <section
      aria-label={t("post.continue")}
      className="mx-auto mt-16 max-w-[54rem]"
    >
      <div className="mb-5 flex items-center gap-4">
        <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
          {t("post.continue")}
        </span>
        <div aria-hidden="true" className="bg-border/75 h-px flex-1" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {newer ? (
          <article className="essay-card essay-card-pager essay-card-pager-newer group items-stretch">
            <div className="bg-muted overflow-hidden">
              <img
                src={newer.cover}
                alt=""
                width={coverDimensions.width}
                height={coverDimensions.height}
                loading="lazy"
                decoding="async"
                className="essay-cover-img h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-1.5 p-4">
              <span className="text-editorial-teal inline-flex items-center gap-1 font-mono text-[0.7rem] font-medium tracking-wider uppercase">
                <ArrowLeft className="size-3" aria-hidden="true" />
                <span>{t("post.newer")}</span>
              </span>
              <h3 className="font-heading text-[1rem] leading-snug font-semibold tracking-tight text-balance">
                <Link
                  to={localizePath(`/posts/${newer.slug}`, locale)}
                  className="card-link group-hover:text-primary transition-colors"
                >
                  {newer.locales[locale].title}
                </Link>
              </h3>
              <time
                dateTime={newer.date}
                className="text-muted-foreground font-mono text-[0.7rem] tabular-nums"
              >
                {formatDate(newer.date, locale)}
              </time>
            </div>
          </article>
        ) : (
          <div aria-hidden="true" className="hidden sm:block" />
        )}

        {older ? (
          <article className="essay-card essay-card-pager essay-card-pager-older group items-stretch">
            <div className="flex flex-col justify-center gap-1.5 p-4 text-right">
              <span className="text-editorial-teal inline-flex items-center justify-end gap-1 font-mono text-[0.7rem] font-medium tracking-wider uppercase">
                <span>{t("post.older")}</span>
                <ArrowRight className="size-3" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-[1rem] leading-snug font-semibold tracking-tight text-balance">
                <Link
                  to={localizePath(`/posts/${older.slug}`, locale)}
                  className="card-link group-hover:text-primary transition-colors"
                >
                  {older.locales[locale].title}
                </Link>
              </h3>
              <time
                dateTime={older.date}
                className="text-muted-foreground font-mono text-[0.7rem] tabular-nums"
              >
                {formatDate(older.date, locale)}
              </time>
            </div>
            <div className="bg-muted overflow-hidden">
              <img
                src={older.cover}
                alt=""
                width={coverDimensions.width}
                height={coverDimensions.height}
                loading="lazy"
                decoding="async"
                className="essay-cover-img h-full w-full object-cover"
              />
            </div>
          </article>
        ) : null}
      </div>
    </section>
  );
}

/**
 * The article shell — editorial header, wide hero cover artwork, prose, and
 * visual prev/next cards — shared by every post.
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
  const { title, summary, tag, readingMinutes, coverAlt } =
    post.locales[locale];
  const Body = post.Body[locale];

  return (
    <article className="mx-auto max-w-[60rem] px-5 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-[43rem]">
        <div className="mb-8">
          <PostBackLink />
        </div>

        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="bg-editorial-teal/12 text-editorial-teal rounded-full px-3 py-0.5 font-medium tracking-wide">
              {tag}
            </span>
            <time
              dateTime={post.date}
              className="text-muted-foreground tabular-nums"
            >
              {formatDate(post.date, locale)}
            </time>
            <span aria-hidden="true" className="text-border select-none">
              ·
            </span>
            <span className="text-muted-foreground">
              {formatReadingTime(readingMinutes, locale)}
            </span>
          </div>

          <h1 className="font-heading display-article font-semibold tracking-tight text-balance">
            {title}
          </h1>

          <p className="text-muted-foreground text-[1.06rem] leading-[1.72] text-pretty sm:text-[1.125rem]">
            {summary}
          </p>
        </header>
      </div>

      <figure className="mx-auto mt-9 max-w-[54rem] sm:mt-11">
        <div className="hero-cover-frame aspect-[16/9] w-full">
          <img
            src={post.cover}
            alt={coverAlt}
            width={coverDimensions.width}
            height={coverDimensions.height}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="post mx-auto mt-11 max-w-[43rem] sm:mt-13">
        <Body />
      </div>

      <PostPager slug={post.slug} />

      {children ? (
        <footer className="border-border/75 mx-auto mt-12 max-w-[43rem] border-t pt-7">
          {children}
        </footer>
      ) : null}
    </article>
  );
}

/** The way back to the index, styled as a tactile pill. */
export function PostBackLink() {
  const locale = useLocale();
  const t = useTranslate();

  return (
    <Link
      to={localizePath("/", locale)}
      className="editorial-surface text-muted-foreground hover:border-primary/40 hover:text-primary group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wide transition-colors"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
      />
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
    <p className="text-muted-foreground [&_a]:text-primary [&_a]:decoration-primary/40 [&_a]:hover:decoration-primary mt-5 text-xs leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors">
      {children}
    </p>
  );
}
