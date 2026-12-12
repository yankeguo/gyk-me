/**
 * Quiet editorial colophon at the edge of the page: brand mark, back-to-top
 * shortcut on articles, and sponsor + GitHub links.
 */
import { ArrowUp, Heart } from "lucide-react";
import { useLocation } from "react-router";

import { siteEmail, stripLocale } from "~/lib/i18n";
import { useTranslate } from "~/lib/use-i18n";

function GithubMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function SiteFooter() {
  const t = useTranslate();
  const { pathname } = useLocation();
  const isPost = stripLocale(pathname).startsWith("/posts/");

  return (
    <footer className="mt-8 pb-10">
      <div className="mx-auto max-w-[68rem] px-5 sm:px-6">
        <div className="border-border/70 text-muted-foreground flex flex-wrap items-center justify-between gap-4 border-t pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-heading text-foreground/90 text-sm font-semibold tracking-tight">
              gyk.me
            </span>
            <span aria-hidden="true" className="text-border select-none">
              ·
            </span>
            <a
              href={`mailto:${siteEmail}`}
              className="hover:text-primary font-mono text-xs tracking-wide transition-colors"
            >
              {siteEmail}
            </a>
            {isPost ? (
              <>
                <span aria-hidden="true" className="text-border select-none">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0 })}
                  className="bg-secondary/80 hover:bg-accent hover:text-foreground focus-visible:ring-ring/50 inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs tracking-wide transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <ArrowUp className="size-3" aria-hidden="true" />
                  <span>{t("post.top")}</span>
                </button>
              </>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/sponsors/yankeguo"
              target="_blank"
              rel="noreferrer"
              aria-label={t("sponsor.link")}
              title={t("sponsor.link")}
              className="border-border/80 bg-card/80 hover:border-primary/40 hover:text-primary inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wide transition-colors"
            >
              <Heart className="text-primary size-3.5" aria-hidden="true" />
              <span>{t("sponsor.label")}</span>
            </a>
            <a
              href="https://github.com/yankeguo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="border-border/80 bg-card/80 text-muted-foreground hover:border-primary/40 hover:text-foreground focus-visible:ring-ring/50 inline-flex size-8 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <GithubMark className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
