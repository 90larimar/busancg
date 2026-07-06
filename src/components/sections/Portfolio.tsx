"use client";

import { CASE_STUDIES, LOGOS } from "@/lib/images";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function Portfolio() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const [lightbox, setLightbox] = useState<(typeof CASE_STUDIES)[number] | null>(null);

  const updatePerView = useCallback(() => {
    if (window.innerWidth < 640) setPerView(1);
    else if (window.innerWidth < 1024) setPerView(2);
    else setPerView(3);
  }, []);

  useEffect(() => {
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, [updatePerView]);

  const maxIndex = Math.max(0, CASE_STUDIES.length - perView);

  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const visible = CASE_STUDIES.slice(index, index + perView);
  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <Section id="portfolio" background="accent">
      <Container>
        <SectionHeader
          label="Portfolio"
          title="Before & After"
          description="실제 시공 사례 Before/After 카드입니다. 이미지를 클릭하면 크게 볼 수 있습니다."
        />

        <div className="mb-12 flex justify-center">
          <Image
            src={LOGOS.symbol}
            alt="철거의 모든것"
            width={56}
            height={56}
            className="opacity-90"
          />
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                >
                  <button
                    onClick={() => setLightbox(item)}
                    className="card-premium group w-full text-left transition-all hover:shadow-lg"
                  >
                    <div className="flex items-center justify-center overflow-visible bg-[#f5f5f5] p-3 sm:p-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="block h-auto w-full max-w-full object-contain"
                        style={{ objectFit: "contain" }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="relative bg-white p-6 md:p-7">
                      <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4 text-secondary" />
                      </div>
                      <span className="text-label !text-[10px]">{item.category}</span>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-secondary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{item.location}</p>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              disabled={index === 0}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition-all",
                index === 0
                  ? "cursor-not-allowed opacity-40"
                  : "hover:border-primary hover:text-primary"
              )}
              aria-label="이전"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-muted"
                  )}
                  aria-label={`${i + 1}번째 슬라이드`}
                />
              ))}
            </div>
            <button
              onClick={next}
              disabled={index >= maxIndex}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition-all",
                index >= maxIndex
                  ? "cursor-not-allowed opacity-40"
                  : "hover:border-primary hover:text-primary"
              )}
              aria-label="다음"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-secondary/90 p-5 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="max-h-[92vh] max-w-3xl overflow-auto rounded-2xl bg-[#f5f5f5] p-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="block h-auto w-full max-h-[85vh] max-w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
