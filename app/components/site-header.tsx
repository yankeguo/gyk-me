import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";

import { LocaleSwitcher } from "~/components/locale-switcher";
import { ModeToggle } from "~/components/mode-toggle";
import { localizePath, stripLocale } from "~/lib/i18n";
import { useLocale, useTranslate } from "~/lib/use-i18n";

/**
 * Scroll-driven reading progress bar.
 * Browsers supporting CSS `animation-timeline: scroll()` drive it directly on
 * the compositor thread; older browsers fall back to a passive scroll listener.
 */
function ReadingProgress() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      fill.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="reading-progress-track">
      <div ref={fillRef} className="reading-progress-fill" />
    </div>
  );
}

export function SiteHeader() {
  const locale = useLocale();
  const t = useTranslate();
  const { pathname } = useLocation();
  const basePath = stripLocale(pathname);
  const isPost = basePath.startsWith("/posts/");

  return (
    <>
      {isPost ? <ReadingProgress key={pathname} /> : null}
      <header className="pointer-events-none sticky top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
        <div className="editorial-header-bar pointer-events-auto mx-auto flex min-h-12 max-w-[68rem] items-center justify-between gap-3 rounded-full px-3.5 py-1.5 backdrop-blur-xl sm:px-5">
          <Link
            to={localizePath("/", locale)}
            aria-current={basePath === "/" ? "page" : undefined}
            className="group inline-flex items-center gap-2.5 rounded-full py-1 pr-2 pl-1 transition-colors"
          >
            <span
              aria-hidden="true"
              className="bg-primary ring-primary/20 size-2.5 rounded-full ring-4 transition-transform duration-300 group-hover:scale-115"
            />
            <span className="font-heading text-foreground group-hover:text-primary text-[1.02rem] font-semibold tracking-tight transition-colors">
              {t("site.name")}
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <LocaleSwitcher />
            <ModeToggle />
          </div>
        </div>
      </header>
    </>
  );
}
