import Link from "next/link";
import PageShell from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs text-accent tracking-widest mb-6">404</p>
        <h1 className="font-display text-5xl md:text-7xl font-light text-ink-dark mb-6">
          Not Found
        </h1>
        <p className="font-body text-sm text-ink-light mb-10 max-w-sm leading-relaxed">
          찾으시는 페이지가 없거나 이동되었습니다.
        </p>
        <Link
          href="/"
          className="label-sm text-ink-dark border border-ink-dark px-8 py-3 hover:bg-ink-dark hover:text-ivory-50 transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </PageShell>
  );
}
