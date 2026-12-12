/**
 * The post registry.
 *
 * Metadata (slug, date, cover artwork, per-locale title, summary, topic tag,
 * and reading time) lives here without importing the prose components, so the
 * index, sitemap, and prev/next pager never pull every article's body into
 * their chunks.
 */

import type { Locale } from "~/lib/i18n";

/** Dimensions shared by every cover illustration in `public/covers/`. */
export const coverDimensions = {
  width: 1344,
  height: 756,
} as const;

/** The copy a listing needs, in one locale. */
export type PostLocale = {
  title: string;
  /** Shown on the index, and used as the page's `description`. */
  summary: string;
  /** Short editorial rubric shown beside the date. */
  tag: string;
  /** Estimated reading time in minutes for this locale's body. */
  readingMinutes: number;
  /** Descriptive alternative text for the cover illustration. */
  coverAlt: string;
};

/** Metadata for one post, without its prose body. */
export type PostSummary = {
  /** URL segment: `/posts/<slug>`, and `/zh/posts/<slug>`. */
  slug: string;
  /** Publication date, `YYYY-MM-DD`. Rendered as written, so it never shifts. */
  date: string;
  /** Path to the 16:9 cover illustration under `public/`. */
  cover: string;
  /** Both locales are required; the site has no fallback content. */
  locales: Record<Locale, PostLocale>;
};

/** One post: an identity, a date, cover art, and a body per locale. */
export type Post = PostSummary & {
  /** The article body per locale, as a component. */
  Body: Record<Locale, () => React.JSX.Element>;
};

/** Newest first — the order the index renders them in. */
const postEntries = {
  "ai-at-home": {
    date: "2026-12-05",
    cover: "/covers/ai-at-home.webp",
    locales: {
      zh: {
        title: "家门以内的 AI",
        tag: "本地智能",
        readingMinutes: 9,
        coverAlt:
          "水粉插画：一扇朱红色入户门将门外深蓝夜云与门内暖阳客厅隔开，玄关矮柜上安静放着一台陶木本地 AI 盒子、绿植与钥匙盘，远处是温暖的厨房拱门。",
        summary:
          "Qwen4-35B-A3B 把原生视频理解、百万上下文和低激活成本装进了消费级主机。今天拦住 AI 进入普通家庭的，越来越不是模型够不够聪明，而是家门这道信任边界。像公共交通之外的私家车一样，一台留在局域网里的本地 AI 盒子，能接住家庭监控记忆、冰箱与厨房管理、老人照护这些云端不敢也算不拢账的日常琐事，让 AI 从效率软件走向真正的普惠。这篇把背后的隐私逻辑、技术拐点，以及离「家用电器」还差的四道门槛一起理清楚。",
      },
      en: {
        title: "AI Behind the Front Door",
        tag: "Local AI",
        readingMinutes: 9,
        coverAlt:
          "Editorial gouache illustration of a terracotta front door separating a cool indigo cloudscape outside from a sunlit cream entryway with a calm ceramic-and-wood home AI box, a potted plant, brass keys, and a warm kitchen archway.",
        summary:
          "Qwen4-35B-A3B packs native video understanding, a million-token context, and tiny active compute onto consumer hardware. What keeps AI out of ordinary homes is increasingly not intelligence, but the trust boundary of the front door. Like the private car alongside public transit, a local AI box inside the home unlocks intimate, continuous scenarios — spatial memory over home cameras, kitchen and fridge tracking, private elder care — that cloud services cannot safely or economically touch. This essay lays out the privacy boundary, the current inflection point, and the four gaps still separating local AI from a true home appliance.",
      },
    },
  },
  "after-general-software": {
    date: "2026-12-03",
    cover: "/covers/after-general-software.webp",
    locales: {
      zh: {
        title: "当通用软件不再是默认",
        tag: "软件架构",
        readingMinutes: 11,
        coverAlt:
          "水粉插画：左侧布满旋钮、仪表与拨杆的繁复控制墙逐渐淡化为铅笔线稿，右侧稳固的深蓝石阶基座上立着一件线条利落的定制陶红仪器。",
        summary:
          "高度可配置的通用软件之所以繁荣，是因为过去修改和交付代码太贵、太慢。当 AI 把改代码、跑测试和发版压缩到几分钟，行为配置会退回源码，外部配置收窄到凭据与部署绑定，软件生态向底层基础库与顶层定制系统两极收拢——大量中间层产品则随之退成参考实现。这篇把背后的机制、工程卡点，以及这套判断不成立的边界一起写清楚。",
      },
      en: {
        title: "When General Software Stops Being the Default",
        tag: "Software",
        readingMinutes: 11,
        coverAlt:
          "Editorial gouache illustration contrasting a cluttered wall of antique dials and levers dissolving into faint blueprint lines on the left with a single clean bespoke terracotta instrument resting atop solid indigo foundation blocks on the right.",
        summary:
          "Heavily configurable general-purpose software flourished because changing and shipping code was slow and expensive. Once AI compresses editing, testing, and deployment to minutes, behavioral configuration returns to source code, external config narrows to credentials and deployment bindings, and software pulls toward foundational libraries and bespoke builds—with much of the middle layer drifting into reference demos as a byproduct. This essay lays out the mechanism, the engineering constraints, and the boundaries where general software still holds.",
      },
    },
  },
  "html-as-interface": {
    date: "2026-11-03",
    cover: "/covers/html-as-interface.webp",
    locales: {
      zh: {
        title: "把 HTML 当作接口",
        tag: "网页与 Agent",
        readingMinutes: 6,
        coverAlt:
          "等距视角水粉插画：阳光洒满秩序明朗的庭院与敞开书页的案桌，一名身着暖黄大衣的人与一只青色折纸鸟并肩走过同一条石阶小径，朝向同一扇朱红拱门。",
        summary:
          "构想一种适合 AI Agent 访问的网页：内容和操作都由基础 HTML 完整表达，CSS 与 JavaScript 只做增强。人保留直接、可修正的基础交互，BrowserMCP 等工具驱动的 Agent 也不必在视觉线索中猜测。不是另做一个 Agent 版，而是让同一个页面成为双方共用的接口。",
      },
      en: {
        title: "HTML Is the Interface",
        tag: "Web & Agents",
        readingMinutes: 7,
        coverAlt:
          "Isometric gouache illustration of a sunlit courtyard with clean modular walkways, an open book on a drafting table, and a human figure walking beside a sage origami bird toward a single luminous terracotta archway.",
        summary:
          "A web page suited to AI agents can express its content and operations completely in basic HTML, with CSS and JavaScript as enhancements. People keep direct, correctable interactions, while agents using tools such as BrowserMCP need not infer everything from visual cues. Not a separate agent edition, but one page serving as an interface for both.",
      },
    },
  },
  "policy-rehearsal": {
    date: "2026-10-02",
    cover: "/covers/policy-rehearsal.webp",
    locales: {
      zh: {
        title: "给政策一次彩排",
        tag: "政策仿真",
        readingMinutes: 10,
        coverAlt:
          "水粉插画：朱红幕布微启的微缩木质剧场舞台，金色追光洒在格纹城市沙盘上，中央护栏前停着数枚木偶棋子，另两枚棋子沿虚线脚印巧妙绕行旁路。",
        summary:
          "好心的政策常常适得其反：人们会把新规则当成一道题，按自己的利益去解，而最先调整好的总是资源最多的一方，成本最后又落回想保护的人身上。我设想用 AI 搭一个政策彩排平台，让模型扮演政策触及的各种身份，包括执行者、中介和专门找漏洞的红队，在落地之前先跑一遍，看谁会绕路、成本落在谁身上，再修改条文。它是压力测试，不是预言。",
      },
      en: {
        title: "A Rehearsal for Policy",
        tag: "Policy",
        readingMinutes: 12,
        coverAlt:
          "Editorial gouache illustration of a miniature theatre stage with parted terracotta curtains and warm spotlights illuminating a checkered city diorama, where wooden figures pause at a red barrier gate while two others curve around a dotted side detour.",
        summary:
          "Well-meant policies keep backfiring: people treat a new rule as a problem to solve for their own advantage, the best-resourced adjust first, and the costs drift back onto the people the rule meant to protect. I propose rehearsing policy with AI: models play the people it touches, including enforcers, intermediaries, and a red team hunting for loopholes, so drafters can see who takes the detour and where the costs land before revising the text. It is a stress test, not a prophecy.",
      },
    },
  },
  taste: {
    date: "2026-09-27",
    cover: "/covers/taste.webp",
    locales: {
      zh: {
        title: "品味",
        tag: "品味与选择",
        readingMinutes: 11,
        coverAlt:
          "水粉静物插画：长架上整齐排满一列几乎完全相同的素灰陶罐，前景石台上独自立着一只沐浴在斜阳中的金边朱红双耳陶瓶，投下清晰的深蓝长影。",
        summary:
          "当选项本身变得廉价，选择就成了价值所在。工业化把普通工业品的价格压到了成本附近，AI 正在对普通的智能做同样的事。仍然标得上价的，是在充裕中做出的选择：做什么、不做什么、什么算完成。这种选择就是品味。它并不消耗效率，而是决定效率生产出来的东西还有没有价格。",
      },
      en: {
        title: "Taste",
        tag: "Craft & Judgment",
        readingMinutes: 14,
        coverAlt:
          "Minimalist gouache still-life of a long receding shelf lined with dozens of identical pale grey ceramic pots, contrasting with a single sculpted terracotta amphora with a gold rim standing in diagonal afternoon sunlight on a foreground plinth.",
        summary:
          "When options get cheap, the value is in the choosing. Industrialization pushed ordinary goods down to cost, and AI is doing the same to ordinary intelligence. What still carries a price is the choice made under abundance: what to make, what to leave out, what counts as done. That choosing is taste. It does not spend efficiency; it decides whether what efficiency produces still has a price.",
      },
    },
  },
  "sensor-actuator": {
    date: "2026-09-15",
    cover: "/covers/sensor-actuator.webp",
    locales: {
      zh: {
        title: "传感器与执行器",
        tag: "人的主体性",
        readingMinutes: 4,
        coverAlt:
          "孔版画风格插画：深蓝夜色纸底中央悬浮着一颗散发暖金微光的多面棱镜，周围环绕纤细同心轨道，外缘左右两侧分别是宁静的凝视之眼与伸出的手掌。",
        summary:
          "我做了很多年的技术乐观主义者。让我开始害怕的不是工作被替代，而是另一件事：当智能变得足够便宜、足够快、随时在场，人会不会从主体降格为 AI 的传感器与执行器。",
      },
      en: {
        title: "Sensor and Actuator",
        tag: "Human Agency",
        readingMinutes: 6,
        coverAlt:
          "Editorial risograph illustration on deep midnight indigo showing a luminous honey-gold polyhedron floating at the center of concentric orbital rings, flanked on the outer arc by a serene stylized eye on the left and a reaching human hand on the right.",
        summary:
          "I was a technology optimist for years. What frightens me is not that AI takes the work. It is that cheap, fast, always-present intelligence demotes the person from subject to the AI's sensors and actuators.",
      },
    },
  },
} as const satisfies Record<string, Omit<PostSummary, "slug">>;

export type PostSlug = keyof typeof postEntries;

export const posts: PostSummary[] = (
  Object.keys(postEntries) as PostSlug[]
).map((slug) => {
  const entry = postEntries[slug];
  return {
    slug,
    date: entry.date,
    cover: entry.cover,
    locales: entry.locales,
  };
});

export function definePost(
  slug: PostSlug,
  Body: Record<Locale, () => React.JSX.Element>,
): Post {
  const entry = postEntries[slug];
  return {
    slug,
    date: entry.date,
    cover: entry.cover,
    locales: entry.locales,
    Body,
  };
}
