"use client";

import { ABOUT } from "@/lib/constants";
import { SITE_IMAGES } from "@/lib/images";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { Award, Shield } from "lucide-react";
import Image from "next/image";

interface AboutProps {
  imageUrl?: string;
}

export function About({ imageUrl }: AboutProps) {
  return (
    <Section background="accent">
      <Container>
        <SectionHeader
          label="About"
          title="대표 소개"
          description="현장을 직접 책임지는 전문가가 함께합니다."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-premium-lg">
              <Image
                src={imageUrl || SITE_IMAGES.aboutPortrait}
                alt={`${ABOUT.name} 대표`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
              <Award className="h-4 w-4" />
              현장 경력 {ABOUT.experience}
            </div>
            <p className="mt-6 text-lg font-semibold text-secondary">
              {ABOUT.name} {ABOUT.title}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">{ABOUT.message}</p>
            <blockquote className="mt-6 border-l-2 border-primary pl-5 text-base font-medium text-secondary italic">
              {ABOUT.philosophy}
            </blockquote>
            <div className="mt-8 space-y-3">
              {ABOUT.certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-3 text-sm text-muted">
                  <Shield className="h-4 w-4 text-primary" />
                  {cert}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
