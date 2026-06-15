"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavModule } from "@/lib/course";
import { ProgressProvider } from "@/lib/progress";

const LEVEL_LABEL: Record<number, string> = {
  0: "Start here",
  1: "Level 1 · Fabric fluent",
  2: "Level 2 · Open networking",
  3: "Level 3 · AI fabrics",
  4: "Level 4 · Systems thinker",
  5: "Level 5 · Interview-ready",
};

function NavList({ nav, onNavigate }: { nav: NavModule[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  let lastLevel = -1;

  return (
    <nav className="px-4 pb-16 pt-2 text-sm">
      <Link
        href="/"
        onClick={onNavigate}
        className={`mb-3 block rounded-md px-3 py-2 font-[family-name:var(--font-display)] font-medium transition-colors ${
          pathname === "/"
            ? "bg-teal-wash text-teal-deep"
            : "text-ink-soft hover:bg-card hover:text-ink"
        }`}
      >
        Course overview
      </Link>

      {nav.map((m) => {
        const showLevel = m.level !== lastLevel;
        lastLevel = m.level;
        const moduleActive = pathname?.startsWith(`/${m.slug}`);
        return (
          <div key={m.slug}>
            {showLevel && (
              <div className="mono-label mt-5 mb-2 px-3">{LEVEL_LABEL[m.level] ?? `Level ${m.level}`}</div>
            )}
            <Link
              href={`/${m.slug}`}
              onClick={onNavigate}
              className={`flex items-baseline gap-2 rounded-md px-3 py-1.5 transition-colors ${
                moduleActive
                  ? "text-ink"
                  : "text-ink-soft hover:bg-card hover:text-ink"
              }`}
            >
              <span className="font-[family-name:var(--font-mono)] text-[0.7rem] text-ink-faint">
                {m.number}
              </span>
              <span className="font-medium leading-snug">{m.title}</span>
            </Link>
            {moduleActive && m.lessons.length > 1 && (
              <ul className="mb-2 ml-3 border-l border-rule pl-3">
                {m.lessons.map((l) => {
                  const href = `/${m.slug}/${l.slug}`;
                  const active = pathname === href || pathname === `${href}/`;
                  return (
                    <li key={l.slug}>
                      <Link
                        href={href}
                        onClick={onNavigate}
                        className={`flex items-center gap-1.5 rounded px-2 py-1 text-[0.82rem] transition-colors ${
                          active ? "text-teal-deep font-medium" : "text-ink-faint hover:text-ink"
                        }`}
                      >
                        {l.kind === "deep-dive" && (
                          <span className="text-amber" aria-hidden>
                            ↳
                          </span>
                        )}
                        {l.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function Shell({ nav, children }: { nav: NavModule[]; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <ProgressProvider>
      {/* Top bar (mobile) */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-rule bg-paper/90 px-4 py-3 backdrop-blur md:hidden">
        <Link href="/" className="font-[family-name:var(--font-display)] font-semibold">
          Open Networking<span className="text-teal"> ·</span> Field Guide
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="rounded-md border border-rule bg-card px-3 py-1.5 text-sm"
        >
          {open ? "✕" : "☰ Modules"}
        </button>
      </header>

      <div className="mx-auto flex w-full max-w-[1500px]">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-rule bg-paper/60 md:block">
          <Link href="/" className="block px-6 pb-2 pt-6">
            <div className="mono-label">Field guide</div>
            <div className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight">
              Open Networking
            </div>
            <div className="font-[family-name:var(--font-display)] text-lg font-semibold leading-tight text-teal">
              the packet&apos;s whole journey
            </div>
          </Link>
          <NavList nav={nav} />
        </aside>

        {/* Mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-30 md:hidden">
            <div
              className="absolute inset-0 bg-ink/30"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <div className="absolute left-0 top-0 h-full w-[85%] max-w-xs overflow-y-auto border-r border-rule bg-paper pt-4 shadow-xl">
              <NavList nav={nav} onNavigate={() => setOpen(false)} />
            </div>
          </div>
        )}

        {/* Main column */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </ProgressProvider>
  );
}
