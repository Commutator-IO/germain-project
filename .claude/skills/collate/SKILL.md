---
name: collate
description: Collates a transcribed volume of the catalogue against another witness of the same text that is only viewable on Gallica (e.g. Fr 12358's propositions against Fr 24256, the Minimes' « gros volume manuscrit »), live in the desktop app's browser pane with the user turning the pages, then records the variants, argues the filiation (shared errors, erasures, interlinear additions, tables referred to but not copied), compares hands, and drafts or updates the French article that reports it — followed by a review pass, a citation check and one French style pass. Use when someone asks to collate, compare two manuscripts, « lance la collation avec … », check whether a copy descends from another manuscript, or to turn such a collation into an article.
---

# Collating two witnesses, live, and writing it up

Worked example: `docs/fr-12358/collation-fr24256.md` and
`docs/fr-12358/article.tex` (13 December 2026).

## 1. Gallica, and who turns the pages

- Gallica's IIIF answers 403 from this machine and from the cloud
  (Cloudflare); it works only on the BnF Datalab wifi. **Never circumvent**:
  no proxy, no other IP, no third-party extraction service, no CAPTCHA
  solving. Every new URL load in the browser pane may raise « Just a
  moment… »: the **user** passes it.
- So the **user navigates** — the viewer's « Folio » field, the ‹ › arrows,
  the zoom — and Claude only takes screenshots and `zoom` crops of the
  current screen. Do not load URLs yourself once a check has appeared.
- Work out the folio → view rule on the first two pages and write it down
  (Fr 24256: recto of f. N = view 2N + 9). Folios found this way correct
  the literature's (Coumet's list was wrong for props 2, 7, 8).
- Screenshots are for reading only. They stay in the session's
  `tool-results/` folder; they are never versioned and never used as
  figures (too blurred, Gallica chrome around). A figure needs the
  full-resolution image (Datalab or BnF reproduction service).
- If the pane shows a grey page or « Une erreur est survenue », ask the user
  to press ‹ then ›, or to leave the zoom; do not retry in a loop.

## 2. How to talk to the user during the session

The user asked for this explicitly; keep to it.

- **Read it yourself first.** Screenshot, zoom on the region, compare with
  the transcription of the other witness. Ask only what you cannot read.
- **One short question at a time**, ending with « ? », with the **position on
  screen**: top / middle / bottom, left / right, « 3ᵉ ligne au-dessus de la
  portée », « juste à gauche du bouton ? ». Name the folio the question is
  about. When the user asks « où ? », count the lines from a landmark.
- Ask the user to **zoom** on a region and then read it yourself; do not ask
  them to transcribe dense numbers.
- When asked « combien de questions/pages encore ? », give a number and the
  breakdown, and say they can stop any time.
- If a question turns out badly posed (wrong page, nothing there), say so
  and withdraw it. A question the user wants to leave: mark it « à revoir »
  and move on; come back to it later.
- Accept the user's reading as theirs (« lu par Michel ») and your own as
  yours (« lu par Claude, zoom d'écran »); never merge the two silently.

## 3. What to look for, in this order

1. **Shared errors** of calculation in the copy (they are already noted in its
   transcription's `\note`s: grep « faux », « faute », « exact »). One shared
   wrong number is worth ten agreeing sentences. Check each in the other
   witness first.
2. **Erasures and interlinear additions** in the other witness: does the copy
   follow the corrected state, keep the struck word, or put the addition in
   the line?
3. **Words the copy's transcription marks `\uncertain{}`**: note how they read
   in the other witness — but **never correct the copy's transcription from
   it** (transcribe skill rule). Report them as the other witness's readings.
4. **Tables**: does the copy copy them, or leave a note / a blank page number?
5. Only then spelling (numbers in figures vs words, -iesme/-ieme), which is
   constant and needs only a mention.

## 4. Recording

Keep `docs/<volume>/collation-<other>.md` up to date after **every** page
(the scratchpad can be wiped): one table row per place —
`| <folio> (vue N) reading | <copy> v. N reading | nature |` — with who read
it, and « à revoir en pleine résolution » where the screen was not enough.
Correct a row when a later reading overturns it (f. 344r « sixiesmes » was
first misread on a cropped view). Write shell edits with heredocs or Python,
never zsh `echo` (escape byte).

## 5. Hands and autographs

- Compare hands on **local images** where the volume is mirrored
  (`archives/<vol>/fNNNN.jpg`, `sips -Z 1400` to a scratch folder), and on
  Gallica with the user for the rest. Ask the user to look at named views
  side by side with three concrete criteria (abbreviation of « pour »,
  « comme », u/v usage).
- The user's judgment on a hand is recorded as theirs. Say « écriture d'un
  aspect différent » rather than « deux mains » until it is settled.
- To compare with the author's own hand, use only a page that a
  **publication** states is autograph (Correspondance, a notice, an article);
  search for one, never pick a page and assume.

## 6. The article

- French, third person (« l'auteur »), signed like `docs/fr-9118/article.tex`
  (name, ORCID, « Chercheur indépendant »). Never mention the GitHub
  repository or the site. Say in « Méthode » and « Sources » which readings
  were made by the model on zoomed views, and that a language model helped.
- Compile with `tectonic` (no fontspec; pdfLaTeX-compatible preamble).
  No literal `\{ \} \# \dots` in prose. Neither the PDF nor any manuscript
  image is versioned.
- Mark what is not yet seen with `\encours{…}` boxes and `\averif`
  (« [à vérifier] »), and remove them as soon as the point is settled.
- Drafting and updates can go to a background agent; send it each new
  collation result as it comes, and check its report against the
  collation file (view numbers drift).

## 7. Finishing passes, once the collation is done

These are the `hexagon-prep` skill's passes; run that skill. In short:

1. **Review** — the `peer-review` skill, intake with `author_request`,
   `author_requested_reader`, local only. Look for claims stronger than what
   was read (« absent » for « non vu », lu d'ensemble vs lu en détail),
   stale comments and captions, statements of the plan that no longer hold.
2. **Citations** — the `citation-verification` skill, by an agent on public
   scholarly sources (Numdam, Persée, OpenEdition, HAL, CrossRef,
   archive.org full text; not Gallica). Check metadata **and** every claim
   attributed to a source against its text (page ranges, what the author
   actually lists). Keep « Non consulté » on works not read; give the user
   the DOIs of those that need their library.
3. **Style** — the `humaniseur-fr` skill, **one pass**, register soutenu,
   third person kept: remove plan announcements and recap conclusions,
   end on what remains open.
4. Do not add citations a skill asks for (e.g. the skills paper) unless the
   user wants them.

## 8. Committing

Only when the user says so. Commit from a worktree of `origin/main`
(`git worktree add --detach <scratchpad>/wt-… origin/main`), never from the
main tree's current branch; check `git worktree list` first, and make sure a
failed `worktree add` does not let later commands run in the main tree
(`set -e`). Commit `article.tex` and the collation file, not the PDF.
