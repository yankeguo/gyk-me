/**
 * The post registry.
 *
 * Metadata (slug, date, per-locale title and summary) lives here without
 * importing the prose components, so the index, sitemap, and prev/next pager
 * never pull every article's body into their chunks.
 */

import type { Locale } from "~/lib/i18n";

/** The copy a listing needs, in one locale. */
export type PostLocale = {
  title: string;
  /** Shown on the index, and used as the page's `description`. */
  summary: string;
};

/** Metadata for one post, without its prose body. */
export type PostSummary = {
  /** URL segment: `/posts/<slug>`, and `/zh/posts/<slug>`. */
  slug: string;
  /** Publication date, `YYYY-MM-DD`. Rendered as written, so it never shifts. */
  date: string;
  /** Both locales are required; the site has no fallback content. */
  locales: Record<Locale, PostLocale>;
};

/** One post: an identity, a date, and a body per locale. */
export type Post = PostSummary & {
  /** The article body per locale, as a component. */
  Body: Record<Locale, () => React.JSX.Element>;
};

/** Newest first — the order the index renders them in. */
const postEntries = {
  "ai-at-home": {
    date: "2026-12-05",
    locales: {
      zh: {
        title: "家门以内的 AI",
        summary:
          "Qwen4-35B-A3B 把原生视频理解、百万上下文和低激活成本装进了消费级主机。今天拦住 AI 进入普通家庭的，越来越不是模型够不够聪明，而是家门这道信任边界。像公共交通之外的私家车一样，一台留在局域网里的本地 AI 盒子，能接住家庭监控记忆、冰箱与厨房管理、老人照护这些云端不敢也算不拢账的日常琐事，让 AI 从效率软件走向真正的普惠。这篇把背后的隐私逻辑、技术拐点，以及离「家用电器」还差的四道门槛一起理清楚。",
      },
      en: {
        title: "AI Behind the Front Door",
        summary:
          "Qwen4-35B-A3B packs native video understanding, a million-token context, and tiny active compute onto consumer hardware. What keeps AI out of ordinary homes is increasingly not intelligence, but the trust boundary of the front door. Like the private car alongside public transit, a local AI box inside the home unlocks intimate, continuous scenarios — spatial memory over home cameras, kitchen and fridge tracking, private elder care — that cloud services cannot safely or economically touch. This essay lays out the privacy boundary, the current inflection point, and the four gaps still separating local AI from a true home appliance.",
      },
    },
  },
  "after-general-software": {
    date: "2026-12-03",
    locales: {
      zh: {
        title: "当通用软件不再是默认",
        summary:
          "高度可配置的通用软件之所以繁荣，是因为过去修改和交付代码太贵、太慢。当 AI 把改代码、跑测试和发版压缩到几分钟，行为配置会退回源码，外部配置收窄到凭据与部署绑定，软件生态向底层基础库与顶层定制系统两极收拢——大量中间层产品则随之退成参考实现。这篇把背后的机制、工程卡点，以及这套判断不成立的边界一起写清楚。",
      },
      en: {
        title: "When General Software Stops Being the Default",
        summary:
          "Heavily configurable general-purpose software flourished because changing and shipping code was slow and expensive. Once AI compresses editing, testing, and deployment to minutes, behavioral configuration returns to source code, external config narrows to credentials and deployment bindings, and software pulls toward foundational libraries and bespoke builds—with much of the middle layer drifting into reference demos as a byproduct. This essay lays out the mechanism, the engineering constraints, and the boundaries where general software still holds.",
      },
    },
  },
  "dsh-infini-goal": {
    date: "2026-11-16",
    locales: {
      zh: {
        title: "dsh-infini-goal：无限目标，也需要节奏",
        summary:
          "dsh-infini-goal 把官方 dsh-goal 的自动续跑改成没有轮次上限、有最小触发间隔和静默时段的长期目标。这篇写它为什么先解决节奏再谈无限，续跑状态怎么落进会话，模型能做什么、不能做什么，以及一直跑下去的代价。",
      },
      en: {
        title: "dsh-infini-goal: Endless Goals Need Pacing",
        summary:
          "dsh-infini-goal reworks the official DSH goal into a long-running objective with no round cap, a minimum interval, and quiet windows. This is why pacing comes before endlessness, how continuation state lives in the Session, what the model may and may not do, and what running indefinitely actually costs.",
      },
    },
  },
  "dsh-devlead": {
    date: "2026-11-16",
    locales: {
      zh: {
        title: "dsh-devlead：把多仓库调度放回普通会话",
        summary:
          "dsh-devlead 是一个普通 DSH 会话加一条只属于人的开关：打开后它把活派给真实、可打开接管的子会话，自己默认不动手写代码。这篇写我为什么这么设计，通知怎么把 lead 叫醒，v0.2.3 多了什么，以及它现在仍然做不好的地方。",
      },
      en: {
        title: "dsh-devlead: Orchestration in Ordinary Sessions",
        summary:
          "dsh-devlead is an ordinary DSH Session with a switch only a human can flip. Once it is on, the lead dispatches work to real Sessions you can open and take over, and does not implement anything itself. This is why it is built that way, how notifications wake the lead, what v0.2.3 added, and what still does not work.",
      },
    },
  },
  "html-as-interface": {
    date: "2026-11-03",
    locales: {
      zh: {
        title: "把 HTML 当作接口",
        summary:
          "构想一种适合 AI Agent 访问的网页：内容和操作都由基础 HTML 完整表达，CSS 与 JavaScript 只做增强。人保留直接、可修正的基础交互，BrowserMCP 等工具驱动的 Agent 也不必在视觉线索中猜测。不是另做一个 Agent 版，而是让同一个页面成为双方共用的接口。",
      },
      en: {
        title: "HTML Is the Interface",
        summary:
          "A web page suited to AI agents can express its content and operations completely in basic HTML, with CSS and JavaScript as enhancements. People keep direct, correctable interactions, while agents using tools such as BrowserMCP need not infer everything from visual cues. Not a separate agent edition, but one page serving as an interface for both.",
      },
    },
  },
  "policy-rehearsal": {
    date: "2026-10-02",
    locales: {
      zh: {
        title: "给政策一次彩排",
        summary:
          "好心的政策常常适得其反：人们会把新规则当成一道题，按自己的利益去解，而最先调整好的总是资源最多的一方，成本最后又落回想保护的人身上。我设想用 AI 搭一个政策彩排平台，让模型扮演政策触及的各种身份，包括执行者、中介和专门找漏洞的红队，在落地之前先跑一遍，看谁会绕路、成本落在谁身上，再修改条文。它是压力测试，不是预言。",
      },
      en: {
        title: "A Rehearsal for Policy",
        summary:
          "Well-meant policies keep backfiring: people treat a new rule as a problem to solve for their own advantage, the best-resourced adjust first, and the costs drift back onto the people the rule meant to protect. I propose rehearsing policy with AI: models play the people it touches, including enforcers, intermediaries, and a red team hunting for loopholes, so drafters can see who takes the detour and where the costs land before revising the text. It is a stress test, not a prophecy.",
      },
    },
  },
  "random-room": {
    date: "2026-09-28",
    locales: {
      zh: {
        title: "随机房间",
        summary:
          "写完《品味》后的一个梦：家里有个每次打开都不一样的房间，场景几个一组，组内只差一点点，而在每一组里选出最好的那个，是我谋生的手段。选择一旦被记录，就会变成下一版的默认，品味在被使用的那一刻就开始被收割。能被学走的是偏好，学不走的是承诺，以及哪些东西根本不是选项。",
      },
      en: {
        title: "The Random Room",
        summary:
          "A dream I had after writing Taste: a room at home that shows a different scene each time it opens, in groups that barely differ, and picking the best of each group is how I make a living. A choice that gets recorded becomes the next default, so taste starts being harvested the moment it is used. What can be learned is a preference. What cannot is a commitment, or the line between options and what is not an option at all.",
      },
    },
  },
  taste: {
    date: "2026-09-27",
    locales: {
      zh: {
        title: "品味",
        summary:
          "当选项本身变得廉价，选择就成了价值所在。工业化把普通工业品的价格压到了成本附近，AI 正在对普通的智能做同样的事。仍然标得上价的，是在充裕中做出的选择：做什么、不做什么、什么算完成。这种选择就是品味。它并不消耗效率，而是决定效率生产出来的东西还有没有价格。",
      },
      en: {
        title: "Taste",
        summary:
          "When options get cheap, the value is in the choosing. Industrialization pushed ordinary goods down to cost, and AI is doing the same to ordinary intelligence. What still carries a price is the choice made under abundance: what to make, what to leave out, what counts as done. That choosing is taste. It does not spend efficiency; it decides whether what efficiency produces still has a price.",
      },
    },
  },
  "sensor-actuator": {
    date: "2026-09-15",
    locales: {
      zh: {
        title: "传感器与执行器",
        summary:
          "我做了很多年的技术乐观主义者。让我开始害怕的不是工作被替代，而是另一件事：当智能变得足够便宜、足够快、随时在场，人会不会从主体降格为 AI 的传感器与执行器。",
      },
      en: {
        title: "Sensor and Actuator",
        summary:
          "I was a technology optimist for years. What frightens me is not that AI takes the work. It is that cheap, fast, always-present intelligence demotes the person from subject to the AI's sensors and actuators.",
      },
    },
  },
  weft: {
    date: "2026-09-14",
    locales: {
      zh: {
        title: "纬线：一次把组合前移到构建期的尝试",
        summary:
          "我试着用编译期组合替掉运行期配置，让一个场景对应一个二进制。范式讲得通，代码也跑得起来，但我最终停在这里：它不错，只是太早。",
      },
      en: {
        title: "Weft: an attempt to move composition to build time",
        summary:
          "I tried to replace runtime configuration with compile-time composition, one binary per scenario. The paradigm held and the code ran, but I stopped — not because it was wrong, because it was early.",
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
    locales: entry.locales,
    Body,
  };
}
