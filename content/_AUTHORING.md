# Authoring lessons

Content lives in `content/<NN>-<module-slug>/`. Each module folder has:

- `_meta.json` — module metadata
- `<NN>-<lesson-slug>.mdx` — one lesson (the `NN` prefix controls order)

Adding a lesson = adding an `.mdx` file. No code changes needed. The nav, prev/next,
TOC, and checkpoint counts are all derived automatically.

## `_meta.json`

```json
{
  "number": "02",
  "level": 1,
  "title": "The data center fabric",
  "kicker": "clos, leaf-spine, and the overlay/underlay split",
  "description": "One-paragraph module summary shown on the module landing page."
}
```

## Lesson frontmatter (YAML at the top of every `.mdx`)

```yaml
---
title: "The data center fabric"
order: 1            # order within the module
kind: overview      # "overview" or "deep-dive"
level: 1            # mastery level 1–5
minutes: 16         # estimated reading time
updated: "2026-06"
summary: "One sentence shown under the title and on the module page."
---
```

## Components (available in every lesson — do NOT import them)

Leave a blank line before and after each block component.

```mdx
<Objective>

- First thing you'll be able to do.
- Second thing.

</Objective>

<Term name="VXLAN" tag="UDP/4789">
A definition. **Bold** and `code` are fine here.
</Term>

<Callout label="The key insight">
An amber emphasis box. Use for the one idea that matters most in the section.
</Callout>

<Diagram caption="A short caption explaining what to notice.">
  <LeafSpineDiagram />
</Diagram>

<Resources kind="watch">
<Video id="YOUTUBE_VIDEO_ID" title="Video title" meta="channel · year" />
<Video list="YOUTUBE_PLAYLIST_ID" title="A playlist" meta="channel" />
</Resources>

<Resources kind="read">
<ResourceCard type="rfc" href="https://..." title="RFC / doc title" meta="source · note" />
<ResourceCard type="book" href="https://..." title="Book / guide" meta="author" />
</Resources>

<Checkpoint>
<CheckItem>A plain-text self-check question?</CheckItem>
<CheckItem>Another plain-text question?</CheckItem>
</Checkpoint>

<StatRow>
<Stat value="102.4 Tbps" label="Broadcom Tomahawk 6, single chip" />
<Stat value="24-bit" label="VXLAN VNI → ~16M segments" />
</StatRow>
```

### Embedding videos
`<Video id="..." />` embeds a YouTube player inline (privacy-friendly nocookie, responsive
16:9, lazy-loaded). The `id` is the part after `watch?v=`. Use `list="..."` to embed a
playlist instead. Prefer `<Video>` over a `vid` ResourceCard when you have a real video id.

### ResourceCard `type` values
`vid` (▶ video) · `read` (↗ web) · `rfc` (§ spec) · `audio` (♪ podcast) · `book` (★ book)

### Diagram components available
`LeafSpineDiagram`, `SonicFlowDiagram`, `ScaleUpScaleOutDiagram`, `RdmaPathDiagram`,
`OverlayUnderlayDiagram`, `DisaggStack`

## MDX rules (important — these prevent build failures)

- The file is **MDX**. A line that starts with `<` is parsed as JSX.
- Use `##` and `###` headings to structure a lesson — they feed the on-this-page TOC.
- `<CheckItem>` text must be **plain** — no markdown, links, or `code`. (Its id is derived
  from the text.) Bold/links inside a CheckItem will desync its checkbox id.
- Don't put a literal `<` or `{` in prose. Write "less than" or escape it.
- Standard markdown works: `**bold**`, lists, tables, fenced code blocks, `> quotes`.
- Don't use HTML comments (`<!-- -->`); use `{/* */}` if you must.

## Voice

Dense, concrete, no filler. Written for a working software engineer — assume they know
distributed systems and APIs, teach them networking. Lead with the mental model, then the
mechanism. Every section should earn its place.
