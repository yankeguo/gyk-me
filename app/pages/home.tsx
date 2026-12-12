import { ArrowRight, Heart, Mail } from "lucide-react";
import { Link, type MetaArgs } from "react-router";

import { coverDimensions, posts, type PostSummary } from "~/content/posts";
import { formatDate } from "~/lib/format-date";
import {
  formatReadingTime,
  localeFromPathname,
  localizePath,
  siteEmail,
  translator,
} from "~/lib/i18n";
import { documentMeta } from "~/lib/meta";
import { useLocale, useTranslate } from "~/lib/use-i18n";

export function homeMeta({ location }: MetaArgs) {
  const locale = localeFromPathname(location.pathname);
  const t = translator(locale);
  const lead = posts[0];

  return documentMeta({
    title: t("meta.home.title"),
    description: t("meta.home.description"),
    image: lead?.cover,
    imageAlt: lead?.locales[locale].coverAlt,
  });
}

/**
 * Chooses desktop column spans on a 6-column editorial grid so any number of
 * archive cards forms balanced rows without leaving a lone orphan at the end.
 */
function archiveColSpanClass(index: number, total: number): string {
  if (total === 1) return "sm:col-span-2 lg:col-span-6 essay-card-split";

  const tabletOrphan =
    total % 2 === 1 && index === total - 1
      ? "sm:col-span-2 essay-card-split "
      : "";

  if (total % 3 === 0) return `${tabletOrphan}lg:col-span-2`;
  if (total % 3 === 2) {
    return `${tabletOrphan}${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`;
  }
  return `${tabletOrphan}${index < 4 ? "lg:col-span-3" : "lg:col-span-2"}`;
}

function isWideArchiveCard(index: number, total: number): boolean {
  if (total === 1) return true;
  if (total % 3 === 0) return false;
  if (total % 3 === 2) return index < 2;
  return index < 4;
}

function LeadEssayCard({ post }: { post: PostSummary }) {
  const locale = useLocale();
  const t = useTranslate();
  const copy = post.locales[locale];

  return (
    <article className="essay-card essay-card-lead group">
      <div className="essay-card-grid">
        <div className="essay-cover-frame bg-muted relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={post.cover}
            alt={copy.coverAlt}
            width={coverDimensions.width}
            height={coverDimensions.height}
            fetchPriority="high"
            decoding="async"
            className="essay-cover-img h-full w-full object-cover"
          />
        </div>

        <div className="essay-card-body flex flex-col justify-between gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-primary/12 text-primary inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.72rem] font-medium tracking-wide">
                <span
                  aria-hidden="true"
                  className="bg-primary size-1.5 rounded-full"
                />
                {t("home.latest")}
              </span>
              <span className="text-editorial-teal font-mono text-[0.72rem] font-medium tracking-wide">
                {copy.tag}
              </span>
              <span aria-hidden="true" className="text-border select-none">
                ·
              </span>
              <time
                dateTime={post.date}
                className="text-muted-foreground font-mono text-[0.72rem] tabular-nums"
              >
                {formatDate(post.date, locale)}
              </time>
              <span aria-hidden="true" className="text-border select-none">
                ·
              </span>
              <span className="text-muted-foreground font-mono text-[0.72rem]">
                {formatReadingTime(copy.readingMinutes, locale)}
              </span>
            </div>

            <h3 className="font-heading text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-[1.85rem]">
              <Link
                to={localizePath(`/posts/${post.slug}`, locale)}
                className="card-link group-hover:text-primary transition-colors"
              >
                {copy.title}
              </Link>
            </h3>

            <p className="text-muted-foreground line-clamp-5 text-[0.96rem] leading-relaxed text-pretty">
              {copy.summary}
            </p>
          </div>

          <div className="text-primary inline-flex items-center gap-1.5 pt-1 text-sm font-medium">
            <span>{t("home.readEssay")}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function EssayCard({
  post,
  wide,
  className,
}: {
  post: PostSummary;
  wide: boolean;
  className?: string;
}) {
  const locale = useLocale();
  const t = useTranslate();
  const copy = post.locales[locale];

  return (
    <article className={`essay-card group ${className ?? ""}`}>
      <div className="essay-card-grid">
        <div className="essay-cover-frame bg-muted aspect-[16/10] w-full overflow-hidden">
          <img
            src={post.cover}
            alt={copy.coverAlt}
            width={coverDimensions.width}
            height={coverDimensions.height}
            loading="lazy"
            decoding="async"
            className="essay-cover-img h-full w-full object-cover"
          />
        </div>

        <div className="essay-card-body flex flex-col justify-between gap-4 p-5 sm:p-6">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.72rem]">
              <span className="text-editorial-teal font-medium tracking-wide">
                {copy.tag}
              </span>
              <span aria-hidden="true" className="text-border select-none">
                ·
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
                {formatReadingTime(copy.readingMinutes, locale)}
              </span>
            </div>

            <h3
              className={
                wide
                  ? "font-heading text-xl leading-snug font-semibold tracking-tight text-balance sm:text-[1.45rem]"
                  : "font-heading text-xl leading-snug font-semibold tracking-tight text-balance"
              }
            >
              <Link
                to={localizePath(`/posts/${post.slug}`, locale)}
                className="card-link group-hover:text-primary transition-colors"
              >
                {copy.title}
              </Link>
            </h3>

            <p
              className={
                wide
                  ? "text-muted-foreground line-clamp-4 text-[0.94rem] leading-relaxed text-pretty"
                  : "text-muted-foreground line-clamp-3 text-[0.92rem] leading-relaxed text-pretty"
              }
            >
              {copy.summary}
            </p>
          </div>

          <div className="text-muted-foreground group-hover:text-primary inline-flex items-center gap-1.5 pt-1 text-xs font-medium tracking-wide transition-colors">
            <span>{t("home.readEssay")}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function HomePage() {
  const t = useTranslate();
  const [leadPost, ...archivePosts] = posts;

  return (
    <div className="mx-auto flex max-w-[68rem] flex-col px-5 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
      <section className="flex flex-col gap-6 pb-12 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pb-16">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="group relative shrink-0">
            <div
              aria-hidden="true"
              className="from-primary/20 to-editorial-ochre/25 absolute -inset-1.5 rounded-[1.85rem] bg-linear-to-br opacity-80 blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <img
              src="/avatar.jpg"
              alt={t("site.name")}
              width={96}
              height={96}
              decoding="async"
              className="border-card relative size-20 rounded-[1.5rem] border-2 object-cover shadow-md transition-transform duration-300 motion-safe:-rotate-2 motion-safe:group-hover:rotate-0 sm:size-24"
            />
          </div>

          <div className="flex max-w-xl flex-col gap-2.5">
            <p className="text-editorial-teal inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest uppercase">
              <span
                aria-hidden="true"
                className="bg-editorial-teal inline-block h-px w-5"
              />
              <span>{t("home.kicker")}</span>
            </p>
            <h1 className="font-heading display-masthead font-semibold tracking-tight text-balance">
              {t("site.name")}
            </h1>
            <p className="text-muted-foreground text-[1.02rem] leading-relaxed text-pretty sm:text-[1.08rem]">
              {t("home.tagline")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <a
            href={`mailto:${siteEmail}`}
            className="editorial-surface text-foreground hover:border-primary/45 hover:text-primary inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs tracking-wide transition-colors"
          >
            <Mail className="text-primary size-3.5" aria-hidden="true" />
            <span>{siteEmail}</span>
          </a>
          <a
            href="https://github.com/sponsors/yankeguo"
            target="_blank"
            rel="noreferrer"
            aria-label={t("sponsor.link")}
            title={t("sponsor.link")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-medium tracking-wide shadow-sm transition-colors"
          >
            <Heart className="size-3.5" aria-hidden="true" />
            <span>{t("sponsor.label")}</span>
          </a>
        </div>
      </section>

      <section
        aria-labelledby="writing-heading"
        className="flex flex-col gap-8"
      >
        <div className="flex items-center gap-4">
          <h2
            id="writing-heading"
            className="font-heading text-foreground text-xl font-semibold tracking-tight sm:text-2xl"
          >
            {t("home.writing")}
          </h2>
          <span className="bg-secondary text-muted-foreground rounded-full px-2.5 py-0.5 font-mono text-xs tabular-nums">
            {posts.length}
          </span>
          <div aria-hidden="true" className="bg-border/75 h-px flex-1" />
        </div>

        {posts.length === 0 ? (
          <p className="text-muted-foreground mt-4">{t("posts.empty")}</p>
        ) : (
          <div className="flex flex-col gap-7 sm:gap-8">
            {leadPost ? <LeadEssayCard post={leadPost} /> : null}

            {archivePosts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-6">
                {archivePosts.map((post, index) => (
                  <EssayCard
                    key={post.slug}
                    post={post}
                    wide={isWideArchiveCard(index, archivePosts.length)}
                    className={archiveColSpanClass(index, archivePosts.length)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}
