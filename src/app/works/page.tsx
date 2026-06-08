import type { Metadata } from "next";
import { works, artistInfo } from "@/data/works";
import PageShell from "@/components/layout/PageShell";
import WorksGrid from "@/components/works/WorksGrid";

export const metadata: Metadata = {
  title: "Works",
  description: `${artistInfo.name}의 캐릭터 디자인 및 일러스트 포트폴리오`,
};

export default function WorksPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Page header */}
        <div className="mb-16 md:mb-20">
          <p className="label-sm text-accent mb-4">Portfolio</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-ink-dark leading-none mb-6">
            Works
          </h1>
          <div className="divider-accent" />
        </div>

        <WorksGrid works={works} />
      </div>
    </PageShell>
  );
}
