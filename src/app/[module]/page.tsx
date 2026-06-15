import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCourse, getModule } from "@/lib/course";
import { LessonCheckCount } from "@/components/ProgressMeter";

type Params = { module: string };

export function generateStaticParams(): Params[] {
  return getCourse().map((m) => ({ module: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { module: moduleSlug } = await params;
  const mod = getModule(moduleSlug);
  return { title: mod?.title ?? "Module", description: mod?.description };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { module: moduleSlug } = await params;
  const mod = getModule(moduleSlug);
  if (!mod) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="mono-label mb-3 flex items-center gap-2">
        <span className="text-teal-deep">{mod.number}</span>
        <span>·</span>
        <span>Level {mod.level}</span>
        {mod.kicker && (
          <>
            <span>·</span>
            <span>{mod.kicker}</span>
          </>
        )}
      </div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {mod.title}
      </h1>
      {mod.description && (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{mod.description}</p>
      )}

      <div className="mono-label mt-10 mb-4">
        {mod.lessons.length} {mod.lessons.length === 1 ? "lesson" : "lessons"}
      </div>
      <div className="grid gap-3">
        {mod.lessons.map((l, i) => (
          <Link
            key={l.slug}
            href={`/${mod.slug}/${l.slug}`}
            className="group rounded-lg border border-rule bg-card p-5 no-underline transition-colors hover:border-teal/50 hover:bg-teal-wash/30"
          >
            <div className="flex items-start gap-4">
              <span className="mt-0.5 font-[family-name:var(--font-mono)] text-sm text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink group-hover:text-teal-deep">
                    {l.title}
                  </span>
                  {l.kind === "deep-dive" && (
                    <span className="rounded bg-amber-wash px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-wide text-amber">
                      deep dive
                    </span>
                  )}
                </div>
                {l.summary && (
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{l.summary}</p>
                )}
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-[0.72rem] text-ink-faint">
                    {l.minutes} min
                  </span>
                  <LessonCheckCount ids={l.checkpointIds} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
