---
name: cover-art
description: >-
  Generate or regenerate a post cover illustration in this site's editorial
  gouache/risograph series style. Use when adding a new essay, creating a cover
  image, or replacing an existing file under public/covers/.
---

# Editorial Cover Art

Every post ships with a `16:9` full-bleed cover illustration at
`public/covers/<slug>.webp` (`1344×756`), displayed as the article hero
(`16:9`), on home cards (`16:10`), in prev/next thumbnails, and in Open Graph
tags.

## Steps

1. **Choose a concrete visual metaphor.** Read the essay and distil its thesis
   into a single architectural vignette, minimalist still-life, or miniature
   diorama. Keep the scene purely visual and symbolic rather than literal UI or
   text.
2. **Pick a contrasting dominant ground.** Check the most recent neighbouring
   covers in `app/content/posts.ts` and choose a different dominant ground tone
   from the series palette below (for example, alternate sunlit ivory/ochre
   grounds with deep midnight-indigo or botanical-teal grounds) so adjacent home
   cards stay visually distinct.
3. **Generate the raw `16:9` illustration** using the `image-generator` subagent
   (or equivalent image generation tool) with the style brief and prompt
   skeleton below.
4. **Inspect the raw image visually** before exporting:
   - Matches the matte gouache/risograph grain and five-color palette of the
     existing covers in `public/covers/`.
   - Contains zero letters, numerals, glyphs, signs, dial labels, or watermarks.
   - Keeps key focal elements safely inset from the extreme left and right edges
     so `16:9` crops cleanly to `16:10` home cards.
   - If any check fails, regenerate before proceeding.
5. **Trim, normalize, and export to WebP.** Check for any pale outer margin
   first (`magick input.jpg -fuzz 8% -format "%@\n" info:`). If a border exists,
   crop it out; otherwise convert directly to `1344×756`:

   ```bash
   magick input.jpg -resize 1344x756^ -gravity center -extent 1344x756 \
     -strip -quality 86 -define webp:method=6 public/covers/<slug>.webp
   ```

   Inspect the exported `.webp` visually to confirm full-bleed edges and crisp
   detail (~90–220 KB).

6. **Wire metadata in `app/content/posts.ts`.** Set `cover: "/covers/<slug>.webp"`
   and fill per-locale `tag`, `readingMinutes`, and descriptive `coverAlt` (both
   `zh` and `en`). Done when `bun run typecheck` and `bun run build` pass.

## Series Art Direction

- **Medium**: Contemporary editorial **gouache and risograph print**
  illustration on warm matte cotton paper (in the lineage of _The New Yorker_,
  _Monocle_, and modern Japanese editorial book covers). Flat-yet-tactile
  layered pigment grain, clean geometric-meets-organic forms, crisp directional
  sunlight, and soft cast shadows.
- **Framing**: Full-bleed edge to edge, with focal subjects comfortably inset
  from horizontal margins for `16:10` card crops.
- **Hard guardrails**: Keep the artwork strictly wordless and non-digital—no
  text, letters, numbers, code, signs, dial markings, UI screens, neon glow,
  circuit patterns, humanoid robots, watermarks, or decorative outer borders.

### Five-Color Series Palette

| Role            | Hex       | Typical Use                                        |
| --------------- | --------- | -------------------------------------------------- |
| Parchment ivory | `#F6EFE4` | Sunlit walls, paper ground, warm highlights        |
| Persimmon       | `#D95D39` | Hero objects, doors, curtains, primary accents     |
| Midnight indigo | `#1F2A3C` | Twilight backdrops, cast shadows, foundation stone |
| Botanical teal  | `#4D8076` | Plants, secondary structures, quiet cool contrast  |
| Sunlit ochre    | `#E3B261` | Window light beams, spotlights, warm brass/gold    |

## Prompt Skeleton

```text
Generate a horizontal widescreen (16:9, full-bleed edge to edge) editorial
cover illustration for an essay titled "<Title>" (<1-sentence thesis>).

Art direction (follow strictly for series consistency):
- Style: Contemporary editorial gouache and risograph print illustration,
  inspired by The New Yorker, Monocle, and modern Japanese editorial book
  covers. Rich matte paper grain, flat-yet-tactile layered pigment, expressive
  geometric-meets-organic shapes, crisp sunlit directional light and soft cast
  shadows.
- Palette: Warm parchment ivory (#F6EFE4), persimmon terracotta (#D95D39),
  deep midnight indigo (#1F2A3C), botanical sage teal (#4D8076), and sunlit
  honey ochre (#E3B261). Lead with <chosen dominant ground tone>.
- Composition: <concrete architectural vignette / still-life / diorama scene>.
  Keep key focal elements comfortably inset from the extreme left and right
  edges so the image crops gracefully to 16:10.
- Hard constraints: Full-bleed edge to edge with no outer margin or frame.
  Purely wordless and physical—no text, letters, numbers, code, dial markings,
  signs, logos, UI screens, neon sci-fi glow, robots, or watermarks.
```
