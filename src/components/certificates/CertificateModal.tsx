"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Certificate } from "@/data/certificates";

type Props = {
  open: boolean;
  certificates: Certificate[];
  index: number;
  onClose: () => void;
  onIndexChange: (next: number) => void;
};

const SWIPE_THRESHOLD = 80;

export default function CertificateModal({
  open,
  certificates,
  index,
  onClose,
  onIndexChange,
}: Props) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + certificates.length) % certificates.length);
  }, [index, certificates.length, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % certificates.length);
  }, [index, certificates.length, onIndexChange]);

  // Reset loader when image changes
  useEffect(() => {
    setImgLoaded(false);
  }, [index, open]);

  // Keyboard support: ESC + arrows
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose, goPrev, goNext]);

  // Lock body scroll while modal open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const current = certificates[index];
  const isPdf = current?.image.toLowerCase().endsWith(".pdf") ?? false;

  const onDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) goNext();
    else if (info.offset.x > SWIPE_THRESHOLD) goPrev();
  };

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110 z-10"
            aria-label="Kapat"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium z-10">
            {index + 1} / {certificates.length}
          </div>

          {/* Prev arrow */}
          {certificates.length > 1 && (
            <button
              onClick={goPrev}
              className="hidden sm:flex absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110 z-10"
              aria-label="Önceki sertifika"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next arrow */}
          {certificates.length > 1 && (
            <button
              onClick={goNext}
              className="hidden sm:flex absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110 z-10"
              aria-label="Sonraki sertifika"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Image container */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
            className="relative w-full max-w-5xl max-h-[88vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] sm:h-[78vh] flex items-center justify-center">
              {isPdf ? (
                <iframe
                  src={current.image}
                  title={current.title}
                  className="w-full h-full bg-white rounded-lg"
                  onLoad={() => setImgLoaded(true)}
                />
              ) : (
                <>
                  {!imgLoaded && (
                    <div className="absolute w-16 h-16 rounded-full border-4 border-white/20 border-t-white animate-spin" />
                  )}
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    priority
                    onLoad={() => setImgLoaded(true)}
                    className={`object-contain transition-opacity duration-500 select-none pointer-events-none ${
                      imgLoaded ? "opacity-100" : "opacity-0"
                    }`}
                    draggable={false}
                  />
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-4 sm:mt-6 text-center max-w-2xl px-4">
              <h3 className="font-display font-semibold text-white text-lg sm:text-2xl leading-snug">
                {current.title}
              </h3>
              <p className="mt-1.5 text-white/70 text-sm sm:text-base">
                {current.institution}
                {current.year ? ` · ${current.year}` : ""}
              </p>
            </div>
          </motion.div>

          {/* Mobile bottom controls */}
          {certificates.length > 1 && (
            <div className="sm:hidden absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 z-10">
              <button
                onClick={goPrev}
                className="w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/10 backdrop-blur-md border border-white/20"
                aria-label="Önceki"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goNext}
                className="w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/10 backdrop-blur-md border border-white/20"
                aria-label="Sonraki"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
