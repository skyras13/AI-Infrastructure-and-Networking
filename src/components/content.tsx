import type { ReactNode } from "react";

/* ── Objective — "By the end you can" ───────────────────────────── */
export function Objective({ children }: { children: ReactNode }) {
  return (
    <div className="my-7 rounded-lg border border-teal/30 bg-teal-wash/60 p-5">
      <div className="mono-label mb-2 text-teal-deep">By the end you can</div>
      <div className="objective-body text-[0.97rem] text-ink">{children}</div>
    </div>
  );
}

/* ── Term — a definition block with a mono tag chip ─────────────── */
export function Term({
  name,
  tag,
  children,
}: {
  name: string;
  tag?: string;
  children: ReactNode;
}) {
  return (
    <div className="my-4 rounded-md border border-rule bg-card p-4">
      <div className="mb-1 flex flex-wrap items-baseline gap-2">
        <span className="font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-ink">
          {name}
        </span>
        {tag && (
          <span className="rounded bg-node px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[0.68rem] tracking-wide text-[#9fd3d7]">
            {tag}
          </span>
        )}
      </div>
      <div className="text-[0.95rem] leading-relaxed text-ink-soft [&>p]:my-1.5">
        {children}
      </div>
    </div>
  );
}

/* ── Callout — amber emphasis box ───────────────────────────────── */
export function Callout({
  label = "The key insight",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className="my-7 rounded-lg border-l-4 border-amber bg-amber-wash/70 p-5">
      <div className="mono-label mb-1.5 text-amber">{label}</div>
      <div className="text-[0.98rem] leading-relaxed text-ink [&>p]:my-1.5 [&>p:first-child]:mt-0">
        {children}
      </div>
    </div>
  );
}

/* ── Diagram — dark schematic panel ─────────────────────────────── */
export function Diagram({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-node bg-node shadow-sm">
      <div className="overflow-x-auto p-5 sm:p-7">{children}</div>
      {caption && (
        <figcaption className="border-t border-white/10 bg-black/20 px-5 py-3 text-[0.82rem] leading-relaxed text-[#9aa9b2]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ── Resources / ResourceCard ───────────────────────────────────── */
const TYPE_ICON: Record<string, { glyph: string; label: string }> = {
  vid: { glyph: "▶", label: "video" },
  read: { glyph: "↗", label: "read" },
  rfc: { glyph: "§", label: "spec" },
  audio: { glyph: "♪", label: "audio" },
  book: { glyph: "★", label: "book" },
};

export function Resources({
  kind = "read",
  children,
}: {
  kind?: "watch" | "read" | "listen";
  children: ReactNode;
}) {
  const label = kind === "watch" ? "Watch" : kind === "listen" ? "Listen" : "Read";
  return (
    <section className="my-7">
      <div className="mono-label mb-3">{label}</div>
      <div className="grid gap-2.5">{children}</div>
    </section>
  );
}

export function ResourceCard({
  href,
  title,
  meta,
  type = "read",
}: {
  href: string;
  title: string;
  meta?: string;
  type?: keyof typeof TYPE_ICON;
}) {
  const icon = TYPE_ICON[type] ?? TYPE_ICON.read;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start gap-3 rounded-md border border-rule bg-card p-3.5 no-underline transition-colors hover:border-teal/50 hover:bg-teal-wash/40"
    >
      <span
        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded bg-teal-wash font-[family-name:var(--font-mono)] text-sm text-teal-deep"
        aria-hidden
      >
        {icon.glyph}
      </span>
      <span className="min-w-0">
        <span className="block font-medium leading-snug text-ink no-underline group-hover:text-teal-deep">
          {title}
        </span>
        {meta && <span className="mt-0.5 block text-[0.8rem] text-ink-faint">{meta}</span>}
      </span>
    </a>
  );
}

/* ── Stat — a single highlighted number/fact ────────────────────── */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-rule bg-card p-4">
      <div className="font-[family-name:var(--font-display)] text-2xl font-semibold text-teal-deep">
        {value}
      </div>
      <div className="mt-1 text-[0.85rem] leading-snug text-ink-soft">{label}</div>
    </div>
  );
}

export function StatRow({ children }: { children: ReactNode }) {
  return <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}
