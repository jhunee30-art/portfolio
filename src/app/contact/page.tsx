import type { Metadata } from "next";
import Link from "next/link";
import { artistInfo } from "@/data/works";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Contact",
};

const commissionTypes = [
  {
    title: "캐릭터 디자인",
    desc: "오리지널 캐릭터 디자인, 기존 캐릭터 리디자인",
    range: "협의 후 결정",
  },
  {
    title: "캐릭터 일러스트",
    desc: "전신 일러스트, 반신, 버스트샷",
    range: "협의 후 결정",
  },
  {
    title: "웹소설 표지",
    desc: "플랫폼 최적화 사이즈 납품",
    range: "협의 후 결정",
  },
  {
    title: "게임 에셋",
    desc: "캐릭터 스프라이트, 카드 일러스트",
    range: "협의 후 결정",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="label-sm text-accent mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl font-light text-ink-dark leading-none mb-6">
            Contact
          </h1>
          <div className="divider-accent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 md:gap-24">
          {/* Left: Contact info */}
          <div className="space-y-12">
            <div>
              <p className="label-sm text-ink-light mb-5">Primary Contact</p>
              <Link
                href={`mailto:${artistInfo.email}`}
                className="font-display text-2xl md:text-3xl font-light text-ink-dark hover:text-accent transition-colors duration-300 break-all"
              >
                {artistInfo.email}
              </Link>
              <p className="font-body text-sm text-ink-light mt-3 leading-relaxed">
                의뢰 내용, 레퍼런스, 예산, 납기일을 포함하여 연락 주시면
                빠르게 답변 드리겠습니다.
              </p>
            </div>

            {/* SNS */}
            <div>
              <p className="label-sm text-ink-light mb-5">Social</p>
              <div className="space-y-3">
                {artistInfo.sns.twitter && (
                  <div className="flex items-center gap-4">
                    <span className="label-sm text-ink-light w-20">Twitter</span>
                    <Link href={artistInfo.sns.twitter} target="_blank" className="font-body text-sm text-ink hover:text-accent transition-colors duration-300">
                      @yourid
                    </Link>
                  </div>
                )}
                {artistInfo.sns.instagram && (
                  <div className="flex items-center gap-4">
                    <span className="label-sm text-ink-light w-20">Instagram</span>
                    <Link href={artistInfo.sns.instagram} target="_blank" className="font-body text-sm text-ink hover:text-accent transition-colors duration-300">
                      @yourid
                    </Link>
                  </div>
                )}
                {artistInfo.sns.artstation && (
                  <div className="flex items-center gap-4">
                    <span className="label-sm text-ink-light w-20">ArtStation</span>
                    <Link href={artistInfo.sns.artstation} target="_blank" className="font-body text-sm text-ink hover:text-accent transition-colors duration-300">
                      yourid
                    </Link>
                  </div>
                )}
                {artistInfo.sns.pixiv && (
                  <div className="flex items-center gap-4">
                    <span className="label-sm text-ink-light w-20">Pixiv</span>
                    <Link href={artistInfo.sns.pixiv} target="_blank" className="font-body text-sm text-ink hover:text-accent transition-colors duration-300">
                      yourid
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Response time */}
            <div className="p-6 bg-ivory-200 border-l-2 border-accent">
              <p className="label-sm text-accent mb-2">Response Time</p>
              <p className="font-body text-sm text-ink leading-relaxed">
                보통 1~3일 내 회신합니다. 급한 의뢰의 경우 메일 제목에
                <span className="font-medium"> [급건]</span>을 표기해 주세요.
              </p>
            </div>
          </div>

          {/* Right: Commission types */}
          <div>
            <p className="label-sm text-ink-light mb-6">Commission Types</p>
            <div className="space-y-1">
              {commissionTypes.map((type, i) => (
                <div
                  key={i}
                  className="p-5 md:p-6 border border-ivory-300 bg-ivory-50 hover:bg-ivory-200 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-body text-sm font-medium text-ink-dark">
                      {type.title}
                    </h3>
                    <span className="label-sm text-accent shrink-0">{type.range}</span>
                  </div>
                  <p className="font-body text-xs text-ink-light leading-relaxed">
                    {type.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 bg-ivory-200">
              <p className="label-sm text-ink-light mb-3">의뢰 시 포함 정보</p>
              <ul className="space-y-2">
                {[
                  "의뢰 종류 및 상세 설명",
                  "레퍼런스 이미지",
                  "예산 범위",
                  "납기 희망일",
                  "납품 파일 형식 (PNG, PSD 등)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-accent mt-1 text-xs">·</span>
                    <span className="font-body text-xs text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href={`mailto:${artistInfo.email}?subject=[의뢰문의]`}
                className="block w-full text-center label-sm text-ivory-50 bg-ink-dark px-8 py-4 hover:bg-accent transition-colors duration-300"
              >
                Send Inquiry →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
