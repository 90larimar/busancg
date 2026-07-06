"use client";

import { WHY_US } from "@/lib/constants";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import {
  Banknote,
  ClipboardCheck,
  MapPin,
  Moon,
  Paintbrush,
  Recycle,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<(typeof WHY_US)[number]["icon"], LucideIcon> = {
  map: MapPin,
  clipboard: ClipboardCheck,
  recycle: Recycle,
  paintbrush: Paintbrush,
  banknote: Banknote,
  moon: Moon,
};

export function WhyUs() {
  return (
    <Section id="why" background="accent">
      <Container>
        <SectionHeader
          label="Why Us"
          title="왜 철거의 모든것인가"
          description="서비스가 아닌, 현장에서 검증된 신뢰와 전문성으로 답합니다."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WHY_US.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={i * 0.06}>
                <div className="card-premium group h-full p-8 md:p-9">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/5">
                    <Icon
                      className="h-5 w-5 text-secondary transition-colors group-hover:text-primary"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-secondary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
