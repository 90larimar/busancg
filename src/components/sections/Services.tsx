"use client";

import { SERVICE_CARDS } from "@/lib/constants";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import {
  Building2,
  Coffee,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Paintbrush,
  Store,
  Trash2,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<(typeof SERVICE_CARDS)[number]["icon"], LucideIcon> = {
  store: Store,
  building: Building2,
  factory: Factory,
  heart: HeartPulse,
  graduation: GraduationCap,
  coffee: Coffee,
  utensils: UtensilsCrossed,
  home: Home,
  paintbrush: Paintbrush,
  trash: Trash2,
};

export function Services() {
  return (
    <Section id="services" background="white">
      <Container>
        <SectionHeader
          label="Services"
          title="철거 종류"
          description="상가부터 공장, 병원까지 — 모든 유형의 철거를 전문적으로 처리합니다."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-5 lg:gap-6">
          {SERVICE_CARDS.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={i * 0.04}>
                <div className="card-premium group flex h-full flex-col items-center justify-center p-6 text-center md:p-8">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-accent/50 transition-all duration-300 group-hover:border-primary/25 group-hover:bg-primary/5">
                    <Icon
                      className="h-5 w-5 text-secondary/80 transition-colors group-hover:text-primary"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight text-secondary md:text-base">
                    {service.title}
                  </h3>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
