import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-start justify-center px-6 py-16">
      <div className="mono-label mb-3">404 · packet dropped</div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight">
        No route to that page.
      </h1>
      <p className="mt-3 text-lg text-ink-soft">
        That path isn&apos;t in the fabric. ECMP can&apos;t hash a flow that doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-teal px-5 py-2.5 font-medium text-white no-underline transition-colors hover:bg-teal-deep"
      >
        ← Back to the course
      </Link>
    </div>
  );
}
