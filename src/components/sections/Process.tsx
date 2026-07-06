"use client";

import { PROCESS_STEPS } from "@/lib/constants";
import { PROCESS_BG } from "@/lib/images";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";

export function Process() {
  return (
    <Section id="process" background="accent" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <Image src={PROCESS_BG} alt="" fill className="object-cover" />
      </div>
      <Container className="relative">
        <SectionHeader label="Process" title="작업 과정" description="문의부터 완료까지, 체계적이고 투명한 6단계 프로세스." />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[23px] hidden w-px bg-border md:left-1/2 md:block" />
          <div className="space-y-6 md:space-y-0">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <div className={`relative flex flex-col md:flex-row md:items-center ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-0 flex h-12 w-12 items-center justify-center md:relative md:left-auto md:mx-auto">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-bold text-primary shadow-sm">
                      {step.step}
                    </div>
                  </div>
                  <div className={`pl-16 md:w-1/2 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <div className="card-premium inline-block p-6 md:p-8">
                      <h3 className="text-lg font-semibold text-secondary">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted">{step.description}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
