import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugify, lessonKey } from "./slug";

export { slugify, lessonKey };

/* ──────────────────────────────────────────────────────────────────────────
   Content model:  course → modules → lessons.

   Adding content = adding files. No code changes required.

     content/
       01-fundamentals/
         _meta.json                  ← module metadata (title, level, kicker…)
         01-overview.mdx             ← a lesson (frontmatter + MDX body)
         02-deep-dive-bgp.mdx
       02-fabric/
         ...

   Each folder name is "<NN>-<slug>"; the NN controls ordering.
   Each lesson file is "<NN>-<slug>.mdx"; the NN controls ordering within a module.
   ────────────────────────────────────────────────────────────────────────── */

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Lesson = {
  moduleSlug: string;
  slug: string;
  order: number;
  title: string;
  kind: "overview" | "deep-dive";
  level: number;
  summary: string;
  minutes: number;
  updated: string;
  body: string;
  headings: Heading[];
  checkpointIds: string[];
};

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type Module = {
  slug: string;
  number: string;
  level: number;
  title: string;
  kicker: string;
  description: string;
  lessons: Lesson[];
};


/** Strip module/lesson order prefix: "01-fundamentals" → "fundamentals". */
function stripPrefix(name: string): { order: number; slug: string } {
  const m = name.match(/^(\d+)[-_](.+)$/);
  if (m) return { order: parseInt(m[1], 10), slug: m[2] };
  return { order: 999, slug: name };
}

/** Pull `## ` / `### ` headings out of the MDX body for the on-this-page TOC. */
function extractHeadings(body: string): Heading[] {
  const headings: Heading[] = [];
  const lines = body.split("\n");
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{2,3})\s+(.*)$/);
    if (m) {
      const depth = m[1].length as 2 | 3;
      const text = m[2].replace(/[#*`]/g, "").trim();
      headings.push({ id: slugify(text), text, depth });
    }
  }
  return headings;
}

/** Stable ids for <CheckItem> elements so progress persists per item.
    Each id is `<moduleSlug>/<lessonSlug>#<slug-of-question-text>` — derived from
    the question text so it stays stable across reordering, and matches the id the
    client <CheckItem> computes from the same text. */
function extractCheckpointIds(moduleSlug: string, lessonSlug: string, body: string): string[] {
  const key = lessonKey(moduleSlug, lessonSlug);
  const ids: string[] = [];
  const re = /<CheckItem>([\s\S]*?)<\/CheckItem>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body)) !== null) {
    ids.push(`${key}#${slugify(m[1])}`);
  }
  return ids;
}

let _cache: Module[] | null = null;

export function getCourse(): Module[] {
  if (_cache) return _cache;
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const moduleDirs = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  const modules: Module[] = moduleDirs.map((dir) => {
    const { slug } = stripPrefix(dir.name);
    const dirPath = path.join(CONTENT_DIR, dir.name);

    const metaPath = path.join(dirPath, "_meta.json");
    const meta = fs.existsSync(metaPath)
      ? JSON.parse(fs.readFileSync(metaPath, "utf8"))
      : {};

    const lessonFiles = fs
      .readdirSync(dirPath)
      .filter((f) => f.endsWith(".mdx"))
      .sort((a, b) => a.localeCompare(b));

    const lessons: Lesson[] = lessonFiles.map((file) => {
      const { order, slug: lessonSlug } = stripPrefix(file.replace(/\.mdx$/, ""));
      const raw = fs.readFileSync(path.join(dirPath, file), "utf8");
      const { data, content } = matter(raw);
      return {
        moduleSlug: slug,
        slug: lessonSlug,
        order: data.order ?? order,
        title: data.title ?? lessonSlug,
        kind: (data.kind as Lesson["kind"]) ?? "overview",
        level: data.level ?? meta.level ?? 1,
        summary: data.summary ?? "",
        minutes: data.minutes ?? 10,
        updated: data.updated ?? "2026-06",
        body: content,
        headings: extractHeadings(content),
        checkpointIds: extractCheckpointIds(slug, lessonSlug, content),
      };
    });

    lessons.sort((a, b) => a.order - b.order);

    return {
      slug,
      number: meta.number ?? stripPrefix(dir.name).order.toString().padStart(2, "0"),
      level: meta.level ?? 1,
      title: meta.title ?? slug,
      kicker: meta.kicker ?? "",
      description: meta.description ?? "",
      lessons,
    };
  });

  _cache = modules;
  return modules;
}

export function getModule(slug: string): Module | undefined {
  return getCourse().find((m) => m.slug === slug);
}

export function getLesson(moduleSlug: string, lessonSlug: string): Lesson | undefined {
  return getModule(moduleSlug)?.lessons.find((l) => l.slug === lessonSlug);
}

/** Flat, course-ordered list of every lesson — used for prev/next + counts. */
export function getLessonSequence(): { module: Module; lesson: Lesson }[] {
  const seq: { module: Module; lesson: Lesson }[] = [];
  for (const m of getCourse()) {
    for (const l of m.lessons) seq.push({ module: m, lesson: l });
  }
  return seq;
}

export function getAdjacentLessons(moduleSlug: string, lessonSlug: string) {
  const seq = getLessonSequence();
  const i = seq.findIndex(
    (s) => s.module.slug === moduleSlug && s.lesson.slug === lessonSlug,
  );
  return {
    prev: i > 0 ? seq[i - 1] : null,
    next: i >= 0 && i < seq.length - 1 ? seq[i + 1] : null,
  };
}

export function totalCheckpoints(): number {
  return getLessonSequence().reduce((n, s) => n + s.lesson.checkpointIds.length, 0);
}

/* Lightweight, serializable projection for client-side nav (no MDX bodies). */
export type NavLesson = {
  slug: string;
  title: string;
  kind: Lesson["kind"];
  minutes: number;
};
export type NavModule = {
  slug: string;
  number: string;
  level: number;
  title: string;
  kicker: string;
  lessons: NavLesson[];
};

export function getNav(): NavModule[] {
  return getCourse().map((m) => ({
    slug: m.slug,
    number: m.number,
    level: m.level,
    title: m.title,
    kicker: m.kicker,
    lessons: m.lessons.map((l) => ({
      slug: l.slug,
      title: l.title,
      kind: l.kind,
      minutes: l.minutes,
    })),
  }));
}
