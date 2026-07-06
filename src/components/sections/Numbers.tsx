"use client";

import { STATS } from "@/lib/constants";
import { Container, Section } from "@/components/ui/layout";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";

export function Numbers() {
  return (
    <Section background="white" className="!py-16 md:!py-20">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="text-4xl font-bold tracking-tight text-secondary md:text-5xl lg:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-semibold text-secondary">
                {stat.label}
              </p>
              <p className="mt-1 text-xs tracking-wider text-muted uppercase">
                {stat.sub}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
