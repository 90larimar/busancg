"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ZoomIn } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
  location: string;
  category: string;
  onZoom?: () => void;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title,
  location,
  category,
  onZoom,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  }, []);

  return (
    <div className={cn("card-premium overflow-hidden", className)}>
      <div
        ref={containerRef}
        className="group relative aspect-[4/3] cursor-col-resize select-none overflow-hidden"
        onPointerDown={(e) => {
          setDragging(true);
          update(e.clientX);
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => dragging && update(e.clientX)}
        onPointerUp={() => setDragging(false)}
      >
        <Image src={afterImage} alt={`${title} After`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="50vw" draggable={false} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image src={beforeImage} alt={`${title} Before`} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="50vw" draggable={false} />
        </div>
        <div className="absolute top-0 bottom-0 z-10 w-px bg-white shadow-lg" style={{ left: `${position}%` }}>
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-secondary shadow-premium">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 3L2 7L5 11M9 3L12 7L9 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-secondary/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">Before</span>
        <span className="absolute top-4 right-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-secondary">After</span>
        {onZoom && (
          <button onClick={(e) => { e.stopPropagation(); onZoom(); }} className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-4 w-4 text-secondary" />
          </button>
        )}
      </div>
      <div className="p-6">
        <span className="text-label !text-[10px]">{category}</span>
        <h3 className="mt-2 text-lg font-semibold text-secondary">{title}</h3>
        <p className="mt-1 text-sm text-muted">{location}</p>
      </div>
    </div>
  );
}
