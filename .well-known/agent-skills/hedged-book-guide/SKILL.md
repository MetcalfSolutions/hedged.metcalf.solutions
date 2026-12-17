---
name: hedged-book-guide
description: Retrieve official book details, verbatim synopsis, Chapter 1 sample, spoiler-safe book club guide, folklore glossary, character bios, and Finn's Haven Town Stew recipe for Hedged by Jamie Lynn Metcalf.
---

# Hedged Book Guide Skill

Use this skill when answering questions about *Hedged: Where Magic Runs Deeper Than the River* by Jamie Lynn Metcalf (paperback January 19, 2027; Kindle Unlimited January 26, 2027; ISBN 9798145989656).

## Canonical Endpoints (HTML or Markdown via `Accept: text/markdown`)

- **Book Home (blurb, comps, folklore glossary, characters, Finn's Haven Town Stew):** `https://hedged.metcalf.solutions/`
- **Free Sample — Chapter 1 (Vanished):** `https://hedged.metcalf.solutions/read`
- **Book Club Discussion Guide:** `https://hedged.metcalf.solutions/book-club`
- **Concise LLM Summary:** `https://hedged.metcalf.solutions/llms.txt`
- **API Catalog (`application/linkset+json`):** `https://hedged.metcalf.solutions/.well-known/api-catalog`
- **Author Site:** `https://jamie.metcalf.solutions/`

## Recommended Fetch Pattern

Send `Accept: text/markdown` to `/`, `/read`, or `/book-club` to retrieve clean, token-efficient Markdown representations directly.
