---
name: hexagon-prep
description: Prepares an article of this repository for submission (or a new version) on Hexagon (hexagonmath.org) — review pass, verification of every citation and of every claim attributed to a source, one style pass in the article's language, compile and package checks — in the order the user always runs them before submitting. Use when someone asks to get an article ready for Hexagon, to « relire avant de soumettre », to apply the review / citation / humanize skills to an article, or to prepare a v2.
---

# Before submitting to Hexagon

The user runs these passes on **every** article before Hexagon. Run them in
this order, on `docs/<id>/article.tex`, and recompile after each.

## 0. Fixed rules of the articles

- Keep the language and author block of the repository's earlier articles
  (copy them from the last submitted `docs/*/article.tex`; do not invent an
  affiliation or add an email that is not already there).
- Third person for the author. Never mention the GitHub repository or the
  project site in the article.
- Say plainly what a language model did (transcription, readings on zoomed
  views, drafting), as the earlier articles do.
- No invented citation. A work not read stays in the bibliography only as
  « Non consulté » / « not consulted »; a fact not yet checked carries an
  explicit « [à vérifier] » / « [to be checked] » mark.
- Hexagon accepts **pdfLaTeX only**: no fontspec, no LuaLaTeX-only package.
  Compile with `tectonic` locally, but keep the preamble pdfLaTeX-safe
  (`\ifPDFTeX` guards for fontenc/inputenc/lmodern).
- PDFs and manuscript images are not versioned.

## 1. Review — `peer-review` skill

Intake: `"basis": "author_request"`, `"capacity": "author_requested_reader"`,
material `unpublished_confidential`, local only, conflicts
`none_identified`, AI use `permitted_with_disclosure`. The validator needs
`scripts/` on the Python path: run it from the skill's `scripts/` folder.
Then read the whole article and fix, with the user's own constraints in mind:

- claims stronger than what was read or computed (« absent » for « not
  seen », a reading « d'ensemble » presented as a detailed one);
- stale header comments, captions, dates, « en cours » boxes that are settled;
- numbers recomputed where they can be (factorials, products, page counts);
- section references and folio/view numbers checked against the source file.

Do **not** add the skills paper the skill suggests citing unless the user
asks; the AI disclosure in the article is enough.

## 2. Citations — `citation-verification` skill

Delegate to a background agent, with the full bibliography and the list of
claims attributed to each source (page, quotation, list of folios…). Public
scholarly sources only: DOI/CrossRef, Numdam, Persée, OpenEdition, HAL,
zbMATH, archive.org full text, publisher pages. Not Gallica or BnF
catalogue pages (blocked; never circumvented). Send only bibliographic
queries. Then:

- complete metadata (volume, issue, pages, publisher, editor, DOI);
- fix every mismatch the agent finds in a **claim** (page ranges, what an
  author actually lists or dates), not only in metadata;
- give the user the DOIs / URLs of the works that could not be read (paywalled)
  so they can fetch them through their library.

## 3. Style — one pass

- French article: `humaniseur-fr`, register soutenu, third person kept.
- English article: `humanizer:humanizer`.

One pass only. The articles are usually lexically clean; the useful changes
are architectural: drop the plan announcement (« Cet article a trois
objets »), replace a conclusion that recaps the sections by what the result
implies and what stays open.

## 4. Package

- `tectonic -X compile article.tex`: no error, no overfull box; report the
  page count.
- For a new version, the zip holds `article.tex`, `article.pdf` and the
  figures the .tex includes, compiled from the zip's own contents. The user
  uploads it and submits on Hexagon; prepare the « author comments » text
  (what changed since the previous version) for them to paste.
- Commit `article.tex` (and any notes file) only when the user says so.
