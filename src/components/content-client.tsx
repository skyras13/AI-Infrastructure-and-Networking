"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { useProgress } from "@/lib/progress";
import { slugify } from "@/lib/slug";

/* Lesson key (moduleSlug/lessonSlug) flows down so CheckItem can build stable ids. */
const LessonKeyContext = createContext<string>("");

export function LessonProvider({
  lessonKey,
  children,
}: {
  lessonKey: string;
  children: ReactNode;
}) {
  return <LessonKeyContext.Provider value={lessonKey}>{children}</LessonKeyContext.Provider>;
}

/* ── Checkpoint — dashed teal self-check box ─────────────────────── */
export function Checkpoint({ children }: { children: ReactNode }) {
  return (
    <section className="my-8 rounded-lg border border-dashed border-teal/60 bg-teal-wash/40 p-5">
      <div className="mono-label mb-3 text-teal-deep">Checkpoint · prove it to yourself</div>
      <ul className="m-0 list-none space-y-1 p-0">{children}</ul>
    </section>
  );
}

function nodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (typeof node === "object" && "props" in node) {
    // @ts-expect-error — React element children
    return nodeText(node.props?.children);
  }
  return "";
}

export function CheckItem({ children }: { children: ReactNode }) {
  const lessonKey = useContext(LessonKeyContext);
  const { isChecked, toggle, ready } = useProgress();
  const id = `${lessonKey}#${slugify(nodeText(children))}`;
  const checked = isChecked(id);

  return (
    <li className="list-none p-0">
      <label className="flex cursor-pointer items-start gap-3 rounded-md px-1.5 py-1.5 transition-colors hover:bg-card/70">
        <input
          type="checkbox"
          checked={ready ? checked : false}
          onChange={() => toggle(id)}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--color-teal)]"
        />
        <span
          className={`text-[0.95rem] leading-relaxed ${
            ready && checked ? "text-ink-faint line-through" : "text-ink"
          }`}
        >
          {children}
        </span>
      </label>
    </li>
  );
}
