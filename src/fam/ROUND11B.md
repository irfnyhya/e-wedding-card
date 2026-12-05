# Round 11b: anti-slop rework of 10 round-11 families, 2026-12-05

The owner: "make sure the design didn't look AI slop. Use Pinterest or Canva or Google as reference."
The lead picked the 10 round-11 families most at risk: aura, embun, kelip, ufuk, diorama, perahu, manggar,
pamor, guntingan, melur. You rework two. Read `ROUND11.md`, `ROUND10.md` and `README.md` first (they still
apply), and your two families' current files. Current covers: `qa/new-30-contact.jpg`.

## 1. References first
Before you change anything, find 2-3 real reference designs per family with web search (WebSearch; load it
with ToolSearch if needed) and, where a page opens as text, by reading it: Pinterest pins, Canva wedding templates,
Etsy/Minted/Paperless Post stationery, Malaysian kad kahwin digital and printed card makers, and photos of the
real craft or motif (songket, batik cap, kerawang, labu sayong, perahu Terengganu, keris pamor, bunga manggar...).
Note what real ones do: type pairing, how the ornament is constructed, palette size, spacing, where the
names sit. Write the links and one line each to `qa/r11b-<letter>/refs.md`. Reference only: never copy a
specific template, layout, artwork or wording.

## 2. What reads as AI slop (remove it)
- Blurred colour orbs, mesh gradients, glows, text-shadow halos, bokeh, lens flares, glassmorphism.
- Default pairing of a light serif with a generic script (Cormorant + Italianno/Great Vibes) used everywhere.
  Pick a pairing a stationer would choose for this concept (e.g. a Didone with a spaced grotesk, an engraved
  roman with small caps, a calligraphic script with real swashes used once, a wood-type or deco face for
  fasad-like concepts). Use needFont() for one or two Google fonts if needed.
- Generic swirls, sparkles, scattered stars, confetti dots, clip-art clouds, flat vector objects with even
  outlines. Ornament must follow the real motif's structure (repeat unit, symmetry, how it is cut/woven/carved).
- Too many colours; uneven spacing; everything centred at the same weight; the same skeleton as other cards.

## 3. Rework
Keep the key, the class prefix and the 8 colourway keys. Change the concept's execution as much as needed:
cover, front page and skin. Same rules as ROUND11 (cover options must all still work: `&cs=both`, `&cs=mono`,
`&cp=mid` (kelip excluded), `&nf=greatvibes`, `&nf=cinzel`, `&ms=xxl`, `&mr=none`, `&mr=bold`,
`&mi=http%3A%2F%2F127.0.0.1%3A8781%2Fqa%2Ftest-mono.png`, `&xl=1`), contrast on all 8 colourways, mobile 390x760,
one opening move, reduced motion, BM/EN.

## 4. Test
Server on port 8781 (already running). Your letter `<L>`:
```sh
FAMS="k1 k2" sh tools/build.sh qa-r11b<L>.html
node tools/audit.mjs qa-r11b<L>.html 8781 qa/r11b-<L> <id>:cover <id>:open <id>:when <id>:rsvp ...
PAGE=qa-r11b<L>.html node tools/card-audit.mjs 8781 qa/r11b-<L>/ca 0 1 --ids <16 ids>
node tools/card-audit-sum.mjs qa/r11b-<L>/ca
```
Look at every screenshot. Put old and new covers side by side (`python tools/review.py`) and be honest: would
a stationer have made this? Check `df -h /c` before big runs; stop and report if under 1 GB free. Screenshot only
with tools/audit.mjs and tools/card-audit.mjs.

## Rules
Write only your two families' files, `qa-r11b<L>.html` and `qa/r11b-<L>/`. No shared files, no sanding.html,
no port, no commit, no in-app browser pane. Final message: per family, the references used (links), what changed,
the card-audit result, and the path of a before/after sheet.
