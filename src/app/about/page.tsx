import type { Metadata } from "next";
import Link from "next/link";
import { artistInfo } from "@/data/works";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "About",
};

const experiences = [
  { year: "2024", desc: "모바일 게임 캐릭터 일러스트 외주 (인디 스튜디오)" },
  { year: "2024", desc: "웹소설 표지 일러스트 다수 납품" },
  { year: "2023", desc: "해외 카드 게임 일러스트 외주" },
  { year: "2023", desc: "상업 캐릭터 디자인 의뢰 다수" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <p className="label-sm text-accent mb-4">About</p>
          <h1 className="font-display text-5xl md:text-7xl font-light text-ink-dark leading-none">
            {artistInfo.name}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 md:gap-24">
          {/* Left column */}
          <div className="space-y-12">
            <div>
              <div className="divider-accent mb-6" />
              <p className="font-body text-base text-ink leading-relaxed mb-6">
                {artistInfo.bio}
              </p>
              <p className="font-body text-sm text-ink-light leading-relaxed">
                게임 회사 합류 또는 프리랜서 의뢰 모두 환영합니다.
                작업 스타일과 역량에 대해 더 자세히 알고 싶으시다면 언제든지 연락 주세요.
              </p>
            </div>

            {/* Skills */}
            <div>
              <p className="label-sm text-ink-light mb-6">Specialties</p>
              <ul className="space-y-3">
                {artistInfo.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    <span className="font-body text-sm text-ink">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div>
              <p className="label-sm text-ink-light mb-5">Tools</p>
              <div className="flex flex-wrap gap-2">
                {["Clip Studio Paint", "Adobe Photoshop", "Adobe Illustrator", "Procreate"].map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-xs text-ink-light border border-ivory-300 px-3 py-1.5"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-12">
            {/* Experience */}
            <div>
              <p className="label-sm text-ink-light mb-6">Experience</p>
              <div className="space-y-6">
                {experiences.map((exp, i) => (
                  <div key={i} className="flex gap-6 pb-6 border-b border-ivory-300 last:border-0 last:pb-0">
                    <span className="font-mono text-xs text-accent shrink-0 mt-0.5">
                      {exp.year}
                    </span>
                    <p className="font-body text-sm text-ink leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Work style */}
            <div>
              <p className="label-sm text-ink-light mb-6">Work Style</p>
              <div className="space-y-4">
                {[
                  { title: "납기 준수", desc: "합의된 일정을 반드시 준수하며, 사전에 일정 조율을 명확히 합니다." },
                  { title: "명확한 커뮤니케이션", desc: "작업 전 방향 확정 후 중간 체크를 통해 수정 사이클을 최소화합니다." },
                  { title: "고해상도 납품", desc: "인쇄 및 디지털 모든 용도에 맞는 고해상도 파일로 납품합니다." },
                ].map((item) => (
                  <div key={item.title} className="p-5 bg-ivory-200">
                    <p className="font-body text-sm font-medium text-ink-dark mb-1">{item.title}</p>
                    <p className="font-body text-xs text-ink-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-block label-sm text-ink-dark border border-ink-dark px-8 py-3 hover:bg-ink-dark hover:text-ivory-50 transition-all duration-300"
              >
                Contact Me →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
