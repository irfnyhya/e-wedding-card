# Round 11c: bring 11 round-11 families to the Malaysian wedding-card convention, 2026-12-05

The owner compared our cards with what Malaysian couples are used to and found ours "kinda weird": too much craft
concept, names too small, first screen crowded, dark defaults, sans or spaced-caps names. The convention
(seen across local e-card makers) is:
- pale paper, soft romantic ornament at the edges, lots of air;
- the couple's names as the hero, in a flowing calligraphic script;
- one serif for everything else;
- a short first screen.

Learn the convention; never copy any maker's art, layout or wording.

You rework the families listed in your task. Read `ROUND11.md` first (the contract, cover options, test commands
still apply), then your families' current files. Current covers: `qa/new-30-contact.jpg`. Reference screens of the
convention (look, don't copy): `qa/competitor/jm-covers.jpg`, `qa/competitor/jm-all.jpg`; ours vs theirs:
`qa/competitor-vs-ours.jpg`.

## What to change (cover, front page, skin)
1. **The motif becomes a frame or border only.**
   - The family's object (drum, palm sprays, cloud carving, block print, marbled paper, marquetry, cane, fireflies,
     window shadow, tribute tree, headcloth) moves to the edges, corners, a top crest or a border band, finer and lighter.
   - The middle of the card is plain pale paper holding the type. Nothing sits behind or between the names.
2. **Pale default.**
   - Reorder `themes` so the first colourway (the default, shown in the gallery) is pale: ivory, cream, blush, sage
     tint, powder blue or champagne.
   - Make at least 4 of the 8 pale. Dark ones stay as alternates further down the list.
   - Keep the 8 colourway keys (`k`) unchanged; you may adjust their colours and order.
3. **Type.**
   - Names in a flowing calligraphic script with real capitals at about 56-72 px on the 390 px screen (`clamp()`,
     e.g. `clamp(48px,16cqi,68px)`), the ampersand smaller between them.
   - Choose a script with character, not the generic one every family uses: Pinyon Script, Parisienne, Alex Brush,
     Monsieur La Doulaise, Rouge Script, Mrs Saint Delafield, Italianno; load it with `needFont()` if it isn't loaded.
     Check the capitals A, N, S, F, M, R look good.
   - Everything else is one serif (Cormorant Garamond or EB Garamond), small spaced capitals for labels. No sans,
     no all-caps names.
   - The engine's name-font cover option must still override your script.
4. **First screen, about 5 items.**
   - The opened front page shows: the kicker (`ev(o,L)`, class `kicker`), the names, one date row (day | big date
     number | month year, or a single line), and the venue. That's all above the fold at 390x760 with the dock.
   - The couple photo, the Hijri date, the time and the "Maklumat Majlis" button move below that (lower on the page,
     reached by scrolling).
   - The cover keeps its open control, but strip it to kicker, names, date and the guest line.
5. **Wider margins**: at least 11-13 % side padding for type, generous line spacing, centred.
6. **Contrast**: ink on pale paper must reach 4.5:1; small labels too. Script names at 56 px+ need 3:1 at least,
   aim for 4.5.

Keep: the key, the class prefix, the 8 colourway keys, one opening move of 0.9-1.6 s, the reduced-motion block,
BM/EN, server safety (no document/window at load), all cover options (`&cs=both`, `&cs=mono`, `&cp=mid` (kelip
excluded), `&nf=greatvibes`, `&nf=cinzel`, `&ms=xxl`, `&mr=none`, `&mr=bold`,
`&mi=http%3A%2F%2F127.0.0.1%3A8781%2Fqa%2Ftest-mono.png`, `&xl=1`). No faces or people, no alcohol, no other faiths'
symbols, no readable Qur'anic text.

## Test
Server on port 8781 (already running). Your letter `<L>`:
```sh
FAMS="k1 k2 k3" sh tools/build.sh qa-r11c<L>.html
node tools/audit.mjs qa-r11c<L>.html 8781 qa/r11c-<L> <id>:cover <id>:open <id>:when <id>:rsvp ...
PAGE=qa-r11c<L>.html node tools/card-audit.mjs 8781 qa/r11c-<L>/ca 0 1 --ids <all 8 ids per family>
node tools/card-audit-sum.mjs qa/r11c-<L>/ca
python tools/review.py qa/r11c-<L>/before-after.jpg <old cover> <new cover> <old open> <new open> ...
```
- Shoot cover and open for the pale default and one dark colourway, the cover options on the default, every
  colourway's cover once.
- Look at every screenshot. Fix every contrast, small-text, overlap or clipping failure that is your family's.
- Old screenshots for before/after: `qa/contact/<key>-<first>-cover.png` and `qa/competitor/ours/<key>-*-open.png`.
- Check `df -h /c` before big runs: stop and report if under 1 GB free. Screenshot only with tools/audit.mjs and
  tools/card-audit.mjs (they clean up their Edge profile).

## Rules
- Write only your families' `src/fam/<key>.js/.css`, `qa-r11c<L>.html` and `qa/r11c-<L>/`.
- No shared files, no other families, no sanding.html, no port, no commit, no in-app browser pane.
- Final message: per family, what changed, the new default colourway, the script chosen, the card-audit result, and
  the before/after sheet path.
