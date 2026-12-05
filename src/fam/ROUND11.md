# Round 11: 30 new families (Malay, Nusantara and modern), 2026-12-04

The owner wants the product prettier: 30 new design families on top of the 141. Five builders work at the same
time, six families each. The concepts (object, opening, palette) are in `qa/new-designs-plan.md`; your six are
under your letter. You may refine a concept if it makes a better card, but keep the key, the class prefix and the
idea, and it must stay distinct from every existing family.

Read first, in this order: `README.md` (the FAMILY() contract, helpers, assets, CSS rules), `REDESIGN.md` and
`ROUND10.md` (the quality bar: why earlier rounds looked AI-generated and what to do instead). Then study the
approved families as the bar: `warkah`, `kolam`, `lukisan`, `satin`, `lanskap`, `lengkung`, `timbul`, `tasik`,
`wau` (src/fam/<key>.js/.css). If the `impeccable` or `design-taste-frontend` skill is available to you, load
one for typography, colour and craft judgement; the stationery bar in ROUND10.md wins where they differ.

## Each family
- New files `src/fam/<key>.js` and `src/fam/<key>.css` only. Class prefix from the plan (`<p>-...`), plus `cv-<key>`
  and `pg-<key>`; skin rules under `.fam-<key>`.
- 8 colourways with Malay names, light and dark, warm and cool. `pagefg` must contrast with `ground`.
- A cover that is a specific, well-made object (layers, fine SVG linework, real textures from `assets/`, shadows),
  confident type sizes, the guest line and the open control built into the object. Label exactly
  `Buka Jemputan` / `Open invitation`.
- One elegant opening of 0.9-1.6 s that follows from the object; the cover ends transparent or moved away.
  At most one very slow ambient motion. A `prefers-reduced-motion` block.
- A composed front page (class `kicker` on the `p` holding `ev(o,L)` right above the names) and a skin with its
  own section frames, heading treatment and dividers; no boxed `.info` grids; readable inputs, segment buttons,
  submit and dock on dark colourways.
- Every word you write in both languages (`o.lang==='en'`). Natural Malay, no machine-sounding "-nya".
- Server safety: no `document`, `window` or `Image` at load time; DOM work only in `skin()`.
- No faces or people, no alcohol, no symbols of other faiths, no readable Qur'anic text.

## Cover options (must work on all six)
Your keys are already in `COVER_OK` (src/3c-copy.js), so the engine applies the couple's cover options to your
cover. Don't set `custom`. For them to work:
- Put the couple's names in plain HTML text (not SVG `<text>`), inside one absolutely positioned text block that
  holds the kicker, names and date, with room above the names: the engine inserts a monogram (`.cv-mono`, up to
  2.2x size) just before the names block, hides the names for "monogram only", and moves the block to the vertical
  middle for "centre". Nothing may overlap or clip in any of these.
- The monogram takes `currentColor` from where it lands; make sure that colour reads on your cover.
Test with these query additions on the qa url (append to the id in audit.mjs jobs, e.g. `melur-x&cs=both:cover:mb`):
`&cs=both` (monogram and names), `&cs=mono` (monogram only), `&cp=mid` (centre), `&nf=greatvibes` and
`&nf=cinzel` (name fonts), `&ms=xxl` (large monogram), `&mr=none`, `&mr=bold` (ring styles),
`&mi=http%3A%2F%2F127.0.0.1%3A8781%2Fqa%2Ftest-mono.png` (an uploaded image monogram; keep the colons encoded),
`&xl=1` (the guest BM/EN switch).

## Test (do it, and look at every screenshot with Read)
The static server for this worktree runs on **port 8781** (don't start another; don't use 8766/8767, those
serve a different checkout). Your letter is `<L>` (a-e).
```sh
FAMS="k1 k2 k3 k4 k5 k6" sh tools/build.sh qa-r11<L>.html
node tools/audit.mjs qa-r11<L>.html 8781 qa/r11<L> <id>:cover <id>:open <id>:when <id>:rsvp <id>:scroll ...
PAGE=qa-r11<L>.html node tools/card-audit.mjs 8781 qa/r11<L>/ca 0 1 --ids <all 48 ids comma separated>
node tools/card-audit-sum.mjs qa/r11<L>/ca     # then read qa/r11<L>/ca/summary.json
```
- For each family: a light and a dark colourway (cover, open, when, rsvp, scroll), every colourway's cover once,
  and the cover options above on one colourway.
- card-audit: fix every colour-contrast failure that is your family's (not the shared dock/form ones it labels
  shared), text under 12 px, text overlap and clipping, and horizontal scroll.
- Tap test: `document.elementFromPoint` at the centre of `#inv-root [data-open]` returns it or a child.
- Put your six covers side by side (`python tools/review.py qa/r11<L>/side.jpg <pngs>`): they must look clearly
  different from each other in construction, not just colour. Iterate until each is genuinely beautiful.
- The build must print `built OK`.

## Rules
- Write only your six families' files, `qa-r11<L>.html` and `qa/r11<L>/`. Never edit shared files, other
  families, assets or tools. Don't build `sanding.html` and don't run `port:prototype` (the lead does both).
  Never commit or push. Don't open the in-app browser pane.

## Report
Write `qa/r11<L>/report.md`: per family the stationer's paragraph, art used, cover-option results, card-audit
result, issues left, and paths of the final cover and open screenshots plus your side-by-side sheet. Your final
message: one line per family (key, verdict, any open issue).
