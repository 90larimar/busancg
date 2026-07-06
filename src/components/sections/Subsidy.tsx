"use client";

import { SUBSIDY_INFO } from "@/lib/constants";
import { CHANNEL_LABELS, socialLinks } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";
import { ChannelButton } from "@/components/ui/channel-button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function Subsidy() {
  return (
    <Section id="subsidy" background="white">
      <Container>
        <SectionHeader
          label="Subsidy"
          title="철거지원금"
          description="최대 600만원까지 받을 수 있는 철거지원금, 전문가가 신청을 도와드립니다."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-3xl bg-secondary p-8 text-white md:p-10">
              <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: "4/5" }}>
                <Image
                  src={SITE_IMAGES.subsidyBanner}
                  alt="철거지원금 최대 600만원"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <p className="mt-6 text-sm leading-relaxed text-white/60">
                소상공인 폐업·이전, 상가·사무실 임차인 등 지원 대상에 해당하면
                철거 비용의 상당 부분을 지원받을 수 있습니다.
              </p>
              <ChannelButton href={socialLinks.kakaoChannel} variant="kakao" className="mt-6">
                지원금 확인하기
              </ChannelButton>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:col-span-3">
            <Reveal delay={0.1}>
              <div className="card-premium p-8">
                <p className="text-label">최대 지원금</p>
                <p className="mt-2 text-4xl font-bold text-primary">{SUBSIDY_INFO.maxAmount}</p>
                <h3 className="mt-6 text-lg font-semibold text-secondary">지원 대상</h3>
                <ul className="mt-5 space-y-3">
                  {SUBSIDY_INFO.targets.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="card-premium p-8">
                <h3 className="text-lg font-semibold text-secondary">신청 절차</h3>
                <ol className="mt-5 space-y-4">
                  {SUBSIDY_INFO.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">{i + 1}</span>
                      <span className="text-sm text-muted">{step}</span>
                    </li>
                  ))}
                </ol>
                <ChannelButton href={socialLinks.kakaoChannel} variant="kakao" className="mt-6 w-full sm:w-auto">
                  {CHANNEL_LABELS.kakao}
                </ChannelButton>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
