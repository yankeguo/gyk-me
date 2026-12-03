import { Link, type MetaArgs } from "react-router";

import { posts } from "~/content/posts";
import { formatDate } from "~/lib/format-date";
import {
  localeFromPathname,
  localizePath,
  siteEmail,
  translator,
} from "~/lib/i18n";
import { documentMeta } from "~/lib/meta";
import { useLocale, useTranslate } from "~/lib/use-i18n";

export function homeMeta({ location }: MetaArgs) {
  const t = translator(localeFromPathname(location.pathname));
  return documentMeta({
    title: t("meta.home.title"),
    description: t("meta.home.description"),
  });
}

export function HomePage() {
  const locale = useLocale();
  const t = useTranslate();

  return (
    <div className="mx-auto flex max-w-[44rem] flex-col px-5 pt-10 pb-20 sm:px-6 sm:pt-14">
      <section className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
        <img
          src="/avatar.jpg"
          alt={t("site.name")}
          width={68}
          height={68}
          className="ring-border size-16 shrink-0 rounded-full object-cover shadow-sm ring-1 sm:size-[4.25rem]"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="font-heading text-3xl font-medium tracking-tight sm:text-4xl">
            {t("site.name")}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t("home.tagline")}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1">
            <a
              href={`mailto:${siteEmail}`}
              className="text-foreground/85 hover:text-primary decoration-border hover:decoration-primary/60 -my-1 inline-flex items-center py-1 font-mono text-xs tracking-wide underline underline-offset-4 transition-colors sm:text-[0.8125rem]"
            >
              {siteEmail}
            </a>
            <span aria-hidden="true" className="text-border select-none">
              ·
            </span>
            <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="/smime.pem"
                title={t("smime.certificate")}
                className="text-muted-foreground/80 hover:text-foreground -my-1 inline-flex items-center py-1 font-mono text-xs tracking-wide underline-offset-4 transition-colors hover:underline"
              >
                S/MIME
              </a>
              <a
                href="/gpg.asc"
                title={t("gpg.publicKey")}
                className="text-muted-foreground/80 hover:text-foreground -my-1 inline-flex items-center py-1 font-mono text-xs tracking-wide underline-offset-4 transition-colors hover:underline"
              >
                GPG
              </a>
              <a
                href="https://github.com/sponsors/yankeguo"
                target="_blank"
                rel="noreferrer"
                aria-label={t("sponsor.link")}
                title={t("sponsor.link")}
                className="text-muted-foreground/80 hover:text-foreground -my-1 inline-flex items-center py-1 font-mono text-xs tracking-wide underline-offset-4 transition-colors hover:underline"
              >
                {t("sponsor.label")}
              </a>
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="writing-heading" className="mt-12 sm:mt-14">
        <div className="border-border/75 flex items-baseline justify-between border-b pb-2.5">
          <h2
            id="writing-heading"
            className="text-muted-foreground font-mono text-xs tracking-widest uppercase"
          >
            {t("home.writing")}
          </h2>
          <span className="text-muted-foreground/75 font-mono text-xs tabular-nums">
            {posts.length}
          </span>
        </div>

        {posts.length === 0 ? (
          <p className="text-muted-foreground mt-8">{t("posts.empty")}</p>
        ) : (
          <ul className="divide-border/65 divide-y">
            {posts.map((post) => (
              <li key={post.slug} className="group py-6 last:pb-0">
                <time
                  dateTime={post.date}
                  className="text-muted-foreground block font-mono text-xs tracking-wide tabular-nums"
                >
                  {formatDate(post.date, locale)}
                </time>
                <h3 className="mt-1.5">
                  <Link
                    to={localizePath(`/posts/${post.slug}`, locale)}
                    className="font-heading group-hover:text-primary inline-flex items-baseline gap-1.5 text-xl leading-snug font-medium tracking-tight transition-colors"
                  >
                    <span>{post.locales[locale].title}</span>
                    <span
                      aria-hidden="true"
                      className="text-primary/80 -translate-x-1 font-mono text-sm opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </Link>
                </h3>
                <p className="text-muted-foreground mt-2 w-full text-[0.9375rem] leading-relaxed text-pretty">
                  {post.locales[locale].summary}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
