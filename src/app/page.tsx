import Link from "next/link";
import { getCourse, totalCheckpoints } from "@/lib/course";
import { CourseProgress, ModuleMeter } from "@/components/ProgressMeter";

const LEVELS = [
  { n: 1, label: "Fabric fluent", blurb: "Read and reason about a data center network — addressing, switching vs routing, and why leaf-spine replaced everything." },
  { n: 2, label: "Open-networking practitioner", blurb: "Understand disaggregation and explain SONiC's architecture like the distributed system it is." },
  { n: 3, label: "AI-fabric aware", blurb: "Know why GPU traffic breaks normal networks and the standards racing to fix it." },
  { n: 4, label: "Systems thinker", blurb: "See the whole stack — physical (DCIM) to orchestration — and who the players are." },
  { n: 5, label: "Interview-ready", blurb: "Map your own software background onto Celestica's open-networking needs." },
];

export default function Home() {
  const course = getCourse();
  const allIds = course.flatMap((m) => m.lessons.flatMap((l) => l.checkpointIds));
  const total = totalCheckpoints();

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Hero */}
      <div className="mono-label mb-4">Field guide · open networking</div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
        The packet&apos;s
        <br />
        <span className="text-teal">whole journey.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        A sequenced course that takes you from a VLAN tag to a million-GPU AI fabric — built for a
        software engineer moving into open networking, SONiC, and the world Celestica builds in.
      </p>

      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-[family-name:var(--font-mono)] text-[0.78rem] text-ink-faint">
        <span>{course.length} modules</span>
        <span>{total} checkpoints</span>
        <span>~6–8 hrs deep · 90 min fast path</span>
        <span>intermediate → advanced</span>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={`/${course[0]?.slug ?? ""}`}
          className="rounded-lg bg-teal px-5 py-2.5 font-medium text-white no-underline transition-colors hover:bg-teal-deep"
        >
          Start the course →
        </Link>
        <span className="font-[family-name:var(--font-mono)] text-[0.78rem] text-ink-faint">
          fast path: 03 → 04 → 06 → 09
        </span>
      </div>

      <div className="mt-8">
        <CourseProgress allIds={allIds} />
      </div>

      {/* Mastery ladder */}
      <h2 className="mt-16 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        The mastery ladder
      </h2>
      <p className="mt-2 text-ink-soft">Each level builds on the one before it. Climb in order.</p>
      <div className="mt-6 grid gap-3">
        {LEVELS.map((lv) => (
          <div key={lv.n} className="flex gap-4 rounded-lg border border-rule bg-card p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-wash font-[family-name:var(--font-display)] font-semibold text-teal-deep">
              {lv.n}
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] font-semibold">{lv.label}</div>
              <div className="text-[0.92rem] leading-relaxed text-ink-soft">{lv.blurb}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Module list */}
      <h2 className="mt-16 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight">
        Modules
      </h2>
      <div className="mt-6 grid gap-3">
        {course.map((m) => {
          const ids = m.lessons.flatMap((l) => l.checkpointIds);
          return (
            <Link
              key={m.slug}
              href={`/${m.slug}`}
              className="group flex items-center gap-4 rounded-lg border border-rule bg-card p-5 no-underline transition-colors hover:border-teal/50 hover:bg-teal-wash/30"
            >
              <span className="font-[family-name:var(--font-mono)] text-sm text-ink-faint">
                {m.number}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink group-hover:text-teal-deep">
                  {m.title}
                </div>
                {m.kicker && <div className="text-[0.88rem] text-ink-faint">{m.kicker}</div>}
              </div>
              <div className="hidden shrink-0 sm:block">
                <ModuleMeter ids={ids} />
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="mt-20 border-t border-rule pt-6 text-[0.82rem] leading-relaxed text-ink-faint">
        Built Jun 2026 · current facts reflect public reporting through early–mid 2026 and will
        drift — re-verify chip generations and corporate moves before quoting them.
      </footer>
    </div>
  );
}
