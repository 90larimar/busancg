"use client";

import { CHANNEL_LABELS, SITE, socialLinks } from "@/lib/constants";
import { ChannelButton } from "@/components/ui/channel-button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { ArrowRight, Phone } from "lucide-react";

export function CTA() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <Container>
        <Reveal className="text-center">
          <p className="text-label">Get Started</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            지금 바로 무료 견적을
            <br />
            받아보세요
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-white/60">
            부산·경남 전 지역, 24시간 상담 가능.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ChannelButton href={socialLinks.kakaoChannel} variant="kakao" className="!px-8 !py-4">
              카카오톡 견적 상담
              <ArrowRight className="h-4 w-4" />
            </ChannelButton>
            <ChannelButton
              href={`tel:${SITE.phoneTel}`}
              variant="phone"
              external={false}
              icon={<Phone className="h-4 w-4" />}
              className="!px-8 !py-4"
            >
              {CHANNEL_LABELS.phone}
            </ChannelButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
