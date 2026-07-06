"use client";

import { GALLERY_CATEGORIES } from "@/lib/constants";
import { CARD_ASPECT, GALLERY_EXCLUDED_IMAGES, GALLERY_PHOTOS } from "@/lib/images";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import type { GalleryItem } from "../../../data/defaults";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryProps {
  items?: GalleryItem[];
}

function isGalleryFieldPhoto(image: string) {
  if (image.includes("unsplash")) return false;
  if (GALLERY_EXCLUDED_IMAGES.has(image)) return false;
  return true;
}

export function Gallery({ items = [] }: GalleryProps) {
  const [filter, setFilter] = useState("전체");
  const [selected, setSelected] = useState<{
    image: string;
    title: string;
    location: string;
    category: string;
  } | null>(null);

  const allItems = useMemo(() => {
    const seen = new Set<string>();
    const photos = GALLERY_PHOTOS.map((g) => ({ ...g, aspectRatio: CARD_ASPECT }));
    const extra = items.filter((i) => isGalleryFieldPhoto(i.image));
    const merged = [...photos, ...extra];
    return merged.filter((item) => {
      if (seen.has(item.image)) return false;
      seen.add(item.image);
      return true;
    });
  }, [items]);

  const filtered =
    filter === "전체" ? allItems : allItems.filter((i) => i.category === filter);

  return (
    <Section id="gallery" background="accent">
      <Container>
        <SectionHeader
          label="Gallery"
          title="현장 갤러리"
          description="작업 현장·장비·철거 완료 공간 등 실제 현장 사진입니다."
        />

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                filter === cat ? "bg-secondary text-white" : "bg-white text-muted hover:text-secondary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 md:columns-3 md:gap-5 lg:columns-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.04} className="mb-4 break-inside-avoid">
                <motion.button
                  layout
                  onClick={() => setSelected(item)}
                  className="group relative block w-full overflow-hidden rounded-[20px] bg-white"
                >
                  <div className="relative w-full" style={{ aspectRatio: CARD_ASPECT }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4 text-secondary" />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4 text-left opacity-0 transition-opacity group-hover:opacity-100">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-white/70">{item.category}</p>
                    </div>
                  </div>
                </motion.button>
              </Reveal>
            ))}
          </AnimatePresence>
        </div>
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-secondary/90 p-5 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="max-w-4xl overflow-hidden rounded-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-[90vw] max-w-4xl" style={{ aspectRatio: CARD_ASPECT }}>
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-contain object-center"
                />
              </div>
              <div className="p-6">
                <p className="text-lg font-semibold text-secondary">{selected.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {selected.location} · {selected.category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
