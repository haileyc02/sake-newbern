"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Reveal from "@/template-kit/Reveal";

export type GalleryImage = {
  image: string;
  alt: string;
  caption: string;
  // Size of the (already cropped) file, so each tile keeps the photo's own shape
  width: number;
  height: number;
};

type GalleryMasonryProps = {
  images: GalleryImage[];
  labels: { open: string; close: string; previous: string; next: string };
};

const pad = (n: number) => String(n).padStart(2, "0");

// Masonry gallery: every photo keeps its own aspect ratio (no extra cropping),
// captions fade in on hover, and a click opens a full-screen viewer (arrows / Esc work).
export default function GalleryMasonry({
  images,
  labels,
}: GalleryMasonryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (by: number) =>
      setOpen((current) =>
        current === null
          ? current
          : (current + by + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : images[open];

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {images.map((item, index) => (
          <Reveal
            key={item.image}
            delay={(index % 4) * 0.06}
            className="mb-3 break-inside-avoid md:mb-4"
          >
            <button
              type="button"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpen(index);
              }}
              aria-label={`${labels.open}: ${item.caption}`}
              className="group relative block w-full overflow-hidden bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              {/* Dark fade from the bottom, stronger on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-70 transition duration-500 group-hover:opacity-100 md:opacity-0"
              />
              {/* Thin gold frame drawn inside the photo on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-3 border border-brand/0 transition duration-500 group-hover:border-brand/60"
              />
              <span className="absolute inset-x-4 bottom-4 flex items-baseline gap-2.5 text-left transition duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                <span className="font-display text-base italic text-brand">
                  {pad(index + 1)}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white sm:text-[11px] sm:tracking-[0.25em]">
                  {item.caption}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[100] flex flex-col bg-[#0d0a08]/95 backdrop-blur-sm motion-safe:animate-fade-up"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="flex items-baseline gap-3">
              <span className="font-display text-xl italic text-brand">
                {pad(open + 1)}{" "}
                <span className="text-white/40">/ {pad(images.length)}</span>
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white">
                {current.caption}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="grid h-11 w-11 place-items-center text-white/70 ring-1 ring-inset ring-white/20 transition hover:text-brand hover:ring-brand"
            >
              <XMarkIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div
            className="relative flex-1 px-4 pb-6 sm:px-24"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-full w-full">
              <Image
                key={current.image}
                src={current.image}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain motion-safe:animate-fade-up"
              />
            </div>
            {[
              {
                by: -1,
                label: labels.previous,
                Icon: ChevronLeftIcon,
                side: "left-2 sm:left-6",
              },
              {
                by: 1,
                label: labels.next,
                Icon: ChevronRightIcon,
                side: "right-2 sm:right-6",
              },
            ].map(({ by, label, Icon, side }) => (
              <button
                key={by}
                type="button"
                onClick={() => step(by)}
                aria-label={label}
                className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-black/40 text-white/80 ring-1 ring-inset ring-white/20 transition hover:bg-brand hover:text-on-brand hover:ring-brand ${side}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
