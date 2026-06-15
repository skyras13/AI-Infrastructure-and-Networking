"use client";

import { useProgress } from "@/lib/progress";

export function ModuleMeter({ ids }: { ids: string[] }) {
  const { countChecked, ready } = useProgress();
  if (ids.length === 0) return null;
  const done = ready ? countChecked(ids) : 0;
  const pct = Math.round((done / ids.length) * 100);
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-rule">
        <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="font-[family-name:var(--font-mono)] text-[0.7rem] text-ink-faint">
        {done}/{ids.length}
      </span>
    </div>
  );
}

export function CourseProgress({ allIds }: { allIds: string[] }) {
  const { countChecked, ready, reset } = useProgress();
  const done = ready ? countChecked(allIds) : 0;
  const pct = allIds.length ? Math.round((done / allIds.length) * 100) : 0;
  return (
    <div className="rounded-xl border border-rule bg-card p-5">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="mono-label">Your progress</span>
        <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-teal-deep">
          {pct}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-rule">
        <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-[0.78rem] text-ink-faint">
        <span>
          {done} of {allIds.length} checkpoints cleared
        </span>
        <button onClick={reset} className="underline underline-offset-2 hover:text-ink">
          reset
        </button>
      </div>
    </div>
  );
}

export function LessonCheckCount({ ids }: { ids: string[] }) {
  const { countChecked, ready } = useProgress();
  if (ids.length === 0) return null;
  const done = ready ? countChecked(ids) : 0;
  return (
    <span className="font-[family-name:var(--font-mono)] text-[0.72rem] text-ink-faint">
      {done}/{ids.length} checked
    </span>
  );
}
