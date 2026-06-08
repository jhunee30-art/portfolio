import Link from "next/link";
import Image from "next/image";
import { featuredWorks, artistInfo } from "@/data/works";
import PageShell from "@/components/layout/PageShell";
import WorkCard from "@/components/works/WorkCard";

export default function HomePage() {
  return (
    <PageShell>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="min-h-[88vh] flex flex-col justify-between px-6 md:px-12 pt-14 md:pt-20 pb-16 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          {/* Left: Name + title */}
          <div className="flex-1">
            <p className="label-sm text-accent mb-6 md:mb-10">
              Character Designer & Illustrator
            </p>
            <h1 className="font-display font-light text-ink-dark leading-[1.0]">
              <span className="block text-[clamp(3.5rem,9vw,7rem)] tracking-tight">
                {artistInfo.name}
              </span>
              <span className="block text-[clamp(3.5rem,9vw,7rem)] tracking-tight italic text-accent">
                Portfolio
              </span>
            </h1>
          </div>

          {/* Right: Bio snippet */}
          <div className="md:max-w-xs pb-1">
            <div className="divider-accent mb-5" />
            <p className="font-body text-sm text-ink leading-relaxed">
              서브컬처 스타일의 캐릭터 디자인과 일러스트레이션을 전문으로 합니다.
              일본 모바일 게임풍의 여성 캐릭터, 판타지 세계관을 중심으로 작업합니다.
            </p>
            <Link
              href="/works"
              className="inline-flex items-center gap-2 mt-6 label-sm text-ink-dark hover:text-accent transition-colors duration-300"
            >
              View All Works
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex items-center gap-3 mt-auto pt-12 md:pt-0">
          <div className="w-px h-10 bg-accent/40 mx-auto md:mx-0" />
        </div>
      </section>

      {/* ── FEATURED WORKS ────────────────────────────────────── */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="label-sm text-ink-light mb-3">Selected Works</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-ink-dark">
              Featured
            </h2>
          </div>
          <Link
            href="/works"
            className="label-sm text-ink-light hover:text-accent transition-colors duration-300 hidden md:block"
          >
            All Works ({featuredWorks.length}+) →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16">
          {featuredWorks.map((work, i) => (
            <WorkCard key={work.id} work={work} index={i} priority={i < 3} />
          ))}
        </div>

        <div className="mt-16 text-center md:hidden">
          <Link
            href="/works"
            className="label-sm text-ink-dark border border-ink-dark px-8 py-3 hover:bg-ink-dark hover:text-ivory-50 transition-all duration-300"
          >
            All Works
          </Link>
        </div>
      </section>

      {/* ── CTA BAND ──────────────────────────────────────────── */}
      <section className="bg-ivory-200 border-y border-ivory-300 px-6 md:px-12 py-16 md:py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="label-sm text-accent mb-3">Open for Commission</p>
            <h2 className="font-display text-2xl md:text-3xl font-light text-ink-dark">
              캐릭터 디자인 및 일러스트 의뢰 받습니다.
            </h2>
          </div>
          <Link
            href="/contact"
            className="shrink-0 label-sm text-ink-dark border border-ink-dark px-8 py-3 hover:bg-ink-dark hover:text-ivory-50 transition-all duration-300"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
