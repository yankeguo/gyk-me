/**
 * Locale plumbing and message catalogues.
 *
 * Kept free of React imports so it can also be used from `meta()` functions and
 * from `react-router.config.ts` while prerendering.
 */

export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Chinese lives under `/zh`; English is the unprefixed default locale. */
const localePrefixes: Partial<Record<Locale, string>> = { zh: "/zh" };

/** Native display names shown in the language selector menu. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文",
};

/** BCP 47 tags for `<html lang>` and `hreflang`. */
export const languageTags: Record<Locale, string> = {
  en: "en",
  zh: "zh-CN",
};

/** Open Graph locales use underscores, unlike the BCP 47 tags above. */
export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
};

export const siteUrl = "https://gyk.me";

/** Used in `<title>`; the catalogues also carry it as `site.name`. */
export const siteName = "Y.-K. Guo";

export const siteEmail = "hi@gyk.me";

function hasLocalePrefix(pathname: string, locale: Locale): boolean {
  const prefix = localePrefixes[locale];
  if (prefix === undefined) return false;
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function localeFromPathname(pathname: string): Locale {
  return hasLocalePrefix(pathname, "zh") ? "zh" : defaultLocale;
}

/** `/zh/about` -> `/about`; unprefixed paths are returned unchanged. */
export function stripLocale(pathname: string): string {
  const prefix = localePrefixes[localeFromPathname(pathname)];
  if (prefix === undefined) return pathname;
  const rest = pathname.slice(prefix.length);
  return rest === "" ? "/" : rest;
}

/** `/about` in `zh` -> `/zh/about`. */
export function localizePath(pathname: string, locale: Locale): string {
  const base = stripLocale(pathname);
  const prefix = localePrefixes[locale];
  if (prefix === undefined) return base;
  return base === "/" ? prefix : `${prefix}${base}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "zh" : "en";
}

export function absoluteUrl(pathname: string): string {
  return `${siteUrl}${pathname}`;
}

/**
 * GitHub Pages serves directory indexes and 301-redirects `/about` to
 * `/about/`, so the canonical form of every non-root URL carries a trailing
 * slash. Normalizing keeps `canonical` and `hreflang` reciprocal across pages.
 */
export function canonicalPath(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function formatReadingTime(minutes: number, locale: Locale): string {
  return locale === "zh" ? `约 ${minutes} 分钟` : `${minutes} min read`;
}

const en = {
  "site.name": "Y.-K. Guo",
  "meta.home.title": "Y.-K. Guo",
  "meta.home.description": "Y.-K. Guo — projects, notes, and experiments.",
  "home.kicker": "Personal Journal",
  "home.tagline":
    "Essays and field notes on software, AI, tools, and the choices that remain human.",
  "home.writing": "Essays",
  "home.latest": "Latest",
  "home.readEssay": "Read essay",
  "home.archive": "More essays",
  "theme.label": "Theme",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",
  "lang.label": "Language",
  "posts.empty": "Nothing published yet.",
  "sponsor.label": "Sponsor",
  "sponsor.link": "Sponsor on GitHub",
  "post.back": "All essays",
  "post.newer": "Newer",
  "post.older": "Older",
  "post.continue": "Continue reading",
  "post.top": "Back to top",
  "skip.content": "Skip to content",
  loading: "Loading…",
  "error.title": "Oops!",
  "error.status": "Error",
  "error.notFound": "The requested page could not be found.",
  "error.generic": "An unexpected error occurred.",
  "error.back": "Back home",
} as const;

export type MessageKey = keyof typeof en;

const zh: Record<MessageKey, string> = {
  "site.name": "Y.-K. Guo",
  "meta.home.title": "Y.-K. Guo",
  "meta.home.description":
    "Y.-K. Guo 的个人站点 —— 关于软件、AI、工具与人的随笔。",
  "home.kicker": "个人随笔",
  "home.tagline": "关于软件、AI、工具，以及那些依然属于人的判断与选择。",
  "home.writing": "全部文章",
  "home.latest": "最新一篇",
  "home.readEssay": "阅读全文",
  "home.archive": "更多文章",
  "theme.label": "主题",
  "theme.light": "亮色",
  "theme.dark": "深色",
  "theme.system": "跟随系统",
  "lang.label": "语言",
  "posts.empty": "还没有发布任何文章。",
  "sponsor.label": "赞助",
  "sponsor.link": "在 GitHub 上赞助",
  "post.back": "全部文章",
  "post.newer": "较新一篇",
  "post.older": "较早一篇",
  "post.continue": "继续阅读",
  "post.top": "回到顶部",
  "skip.content": "跳到正文",
  loading: "加载中…",
  "error.title": "出错了",
  "error.status": "错误",
  "error.notFound": "找不到请求的页面。",
  "error.generic": "发生了意外错误。",
  "error.back": "返回首页",
};

const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, zh };

export type Translate = (key: MessageKey) => string;

export function translator(locale: Locale): Translate {
  const dictionary = dictionaries[locale];
  return (key) => dictionary[key];
}
