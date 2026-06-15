import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCourse,
  getModule,
  getLesson,
  getAdjacentLessons,
  lessonKey,
} from "@/lib/course";
import { mdxComponents } from "@/components/mdx-components";
import { LessonProvider } from "@/components/content-client";
import { Toc } from "@/components/Toc";
import { ReadingProgress } from "@/components/ReadingProgress";

type Params = { module: string; lesson: string };

export function generateStaticParams(): Params[] {
  const params: Params[] = [];
  for (const m of getCourse()) {
    for (const l of m.lessons) params.push({ module: m.slug, lesson: l.slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const lesson = getLesson(moduleSlug, lessonSlug);
  return {
    title: lesson?.title ?? "Lesson",
    description: lesson?.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const mod = getModule(moduleSlug);
  const lesson = getLesson(moduleSlug, lessonSlug);
  if (!mod || !lesson) notFound();

  const { content } = await compileMDX({
    source: lesson.body,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "append",
              properties: { className: ["heading-anchor"], ariaHidden: true, tabIndex: -1 },
              content: { type: "text", value: "#" },
            },
          ],
        ],
      },
    },
  });

  const { prev, next } = getAdjacentLessons(moduleSlug, lessonSlug);

  return (
    <>
      <ReadingProgress />
      <div className="mx-auto flex w-full max-w-[1180px] gap-10 px-5 py-8 sm:px-8 lg:py-12">
        <article className="min-w-0 flex-1">
          {/* header */}
          <div className="mb-8 border-b border-rule pb-6">
            <div className="mono-label mb-3 flex flex-wrap items-center gap-2">
              <Link href={`/${mod.slug}`} className="text-teal-deep no-underline hover:underline">
                {mod.number} · {mod.title}
              </Link>
              <span>·</span>
              <span>Level {lesson.level}</span>
              <span>·</span>
              <span>{lesson.minutes} min</span>
              {lesson.kind === "deep-dive" && (
                <span className="rounded bg-amber-wash px-1.5 py-0.5 text-amber">deep dive</span>
              )}
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {lesson.title}
            </h1>
            {lesson.summary && (
              <p className="mt-3 text-lg leading-relaxed text-ink-soft">{lesson.summary}</p>
            )}
          </div>

          <LessonProvider lessonKey={lessonKey(moduleSlug, lessonSlug)}>
            <div className="prose">{content}</div>
          </LessonProvider>

          {/* prev / next */}
          <nav className="mt-14 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/${prev.module.slug}/${prev.lesson.slug}`}
                className="group rounded-lg border border-rule bg-card p-4 no-underline transition-colors hover:border-teal/50"
              >
                <div className="mono-label mb-1">← Previous</div>
                <div className="font-medium text-ink group-hover:text-teal-deep">
                  {prev.lesson.title}
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/${next.module.slug}/${next.lesson.slug}`}
                className="group rounded-lg border border-rule bg-card p-4 text-right no-underline transition-colors hover:border-teal/50"
              >
                <div className="mono-label mb-1">Next →</div>
                <div className="font-medium text-ink group-hover:text-teal-deep">
                  {next.lesson.title}
                </div>
              </Link>
            ) : (
              <Link
                href="/"
                className="group rounded-lg border border-rule bg-card p-4 text-right no-underline transition-colors hover:border-teal/50"
              >
                <div className="mono-label mb-1">Course →</div>
                <div className="font-medium text-ink group-hover:text-teal-deep">
                  Back to overview
                </div>
              </Link>
            )}
          </nav>
        </article>

        <Toc headings={lesson.headings} />
      </div>
    </>
  );
}
