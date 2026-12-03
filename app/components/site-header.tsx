import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

import { LocaleSwitcher } from "~/components/locale-switcher";
import { ModeToggle } from "~/components/mode-toggle";
import { localizePath, stripLocale } from "~/lib/i18n";
import { useLocale, useTranslate } from "~/lib/use-i18n";

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden"
    >
      <div
        className="bg-primary h-full origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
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
    <header className="border-border/75 bg-background/88 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-13 max-w-[44rem] items-center justify-between gap-2 px-5 sm:px-6">
        <Link
          to={localizePath("/", locale)}
          aria-current={basePath === "/" ? "page" : undefined}
          className="font-heading hover:text-primary shrink-0 text-[0.9375rem] font-medium tracking-tight transition-colors"
        >
          {t("site.name")}
        </Link>
        <div className="flex items-center gap-1.5">
          <LocaleSwitcher />
          <ModeToggle />
        </div>
      </div>
      {isPost ? <ReadingProgress key={pathname} /> : null}
    </header>
  );
}
