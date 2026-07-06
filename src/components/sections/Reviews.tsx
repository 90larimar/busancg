"use client";

import { REVIEW_SOURCES } from "@/lib/constants";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import type { ReviewItem } from "../../../data/defaults";
import { Star } from "lucide-react";

interface ReviewsProps {
  items: ReviewItem[];
}

const sourceMap: Record<string, { label: string; color: string }> = {
  google: { label: "Google", color: "#4285F4" },
  naver: { label: "네이버", color: "#03C75A" },
  blog: { label: "블로그", color: "#FDBA2D" },
};

export function Reviews({ items }: ReviewsProps) {
  return (
    <Section id="reviews" background="white">
      <Container>
        <SectionHeader
          label="Reviews"
          title="고객 후기"
          description="Google, 네이버, 블로그에서 확인된 실제 고객님의 후기입니다."
        />

        <div className="mb-10 flex justify-center gap-4">
          {REVIEW_SOURCES.map((src) => (
            <span
              key={src.id}
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold"
              style={{ borderColor: `${src.color}30`, color: src.color }}
            >
              {src.label}
            </span>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((review, i) => {
            const source = sourceMap[review.source || "google"] || sourceMap.google;
            return (
              <Reveal key={review.id} delay={i * 0.08}>
                <div className="card-premium flex h-full flex-col p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className={`h-4 w-4 ${j < review.rating ? "fill-primary text-primary" : "text-border"}`}
                        />
                      ))}
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: `${source.color}15`, color: source.color }}
                    >
                      {source.label}
                    </span>
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">
                    &ldquo;{review.content}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                    <div>
                      <p className="text-sm font-semibold text-secondary">{review.name}</p>
                      <p className="text-xs text-muted">{review.location}</p>
                    </div>
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-secondary">
                      {review.service}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
