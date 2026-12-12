import type { MetaDescriptor } from "react-router";

import { absoluteUrl } from "~/lib/i18n";

/**
 * Title, description, and the social tags that must repeat them.
 * `og:url`, `og:locale`, and `og:site_name` are emitted by the root layout,
 * because they come from the URL rather than from the page copy.
 */
export function documentMeta({
  title,
  description,
  type = "website",
  published,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  type?: "website" | "article";
  /** `YYYY-MM-DD`. Emitted as `article:published_time`. */
  published?: string;
  /** Site-relative image path, e.g. `/covers/ai-at-home.webp`. */
  image?: string;
  imageAlt?: string;
}): MetaDescriptor[] {
  const meta: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    {
      name: "twitter:card",
      content: image ? "summary_large_image" : "summary",
    },
  ];

  if (image !== undefined) {
    const resolved = absoluteUrl(image);
    meta.push({ property: "og:image", content: resolved });
    meta.push({ name: "twitter:image", content: resolved });
    if (imageAlt !== undefined) {
      meta.push({ property: "og:image:alt", content: imageAlt });
      meta.push({ name: "twitter:image:alt", content: imageAlt });
    }
  }

  if (published !== undefined) {
    meta.push({ property: "article:published_time", content: published });
  }

  return meta;
}
