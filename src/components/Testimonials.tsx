"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { AnimatedSection } from "./animations";

const testimonials = [
  {
    name: "Ayşe K.",
    role: "Veli",
    initials: "AK",
    grad: "from-primary to-secondary",
    text: "Oğlum 3 yaşında konuşma gecikmesi yaşıyordu. Seymen Bey ile 6 aylık terapi sürecinden sonra inanılmaz bir gelişim gösterdi. Çok profesyonel ve sabırlı bir yaklaşımı var.",
    rating: 5,
  },
  {
    name: "Mehmet Y.",
    role: "Danışan",
    initials: "MY",
    grad: "from-secondary to-rose-400",
    text: "Yetişkin olarak kekemelik ile mücadele ediyordum. Online terapi seansları hayatımı değiştirdi. Artık topluluk önünde konuşmaktan çekinmiyorum. Teşekkürler!",
    rating: 5,
  },
  {
    name: "Fatma S.",
    role: "Veli",
    initials: "FS",
    grad: "from-accent to-rose-400",
    text: "Kızımın artikülasyon bozukluğu için başvurduk. Aile odaklı yaklaşımı sayesinde evde de terapiyi destekleyebildik. Sonuçlar muhteşem oldu.",
    rating: 5,
  },
  {
    name: "Ali D.",
    role: "Veli",
    initials: "AD",
    grad: "from-emerald-400 to-primary",
    text: "Otizm tanılı oğlumuzun iletişim becerileri gözle görülür şekilde gelişti. Seymen Bey her seansta çok özenli ve detaylı çalışıyor. Güvenle tavsiye ederim.",
    rating: 5,
  },
];

const AUTOPLAY_MS = 6500;
const SWIPE_THRESHOLD = 60;

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const total = testimonials.length;
  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(((i % total) + total) % total);
  };
  const next = () => {
    setDirection(1);
    setCurrent((p) => (p + 1) % total);
  };
  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + total) % total);
  };

  // Autoplay (paused on hover / when out of view)
  useEffect(() => {
    if (isHovered || !inView) return;
    const id = setInterval(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % total);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [isHovered, inView, total]);

  // In-view detection (for spotlight + autoplay)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio > 0.4),
      { threshold: [0, 0.4, 0.7] }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const t = testimonials[current];
  const tPrev = testimonials[(current - 1 + total) % total];
  const tNext = testimonials[(current + 1) % total];

  const onDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD) next();
    else if (info.offset.x > SWIPE_THRESHOLD) prev();
  };

  return (
    <section
      ref={sectionRef}
      id="yorumlar"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="section-spacing relative overflow-hidden bg-gradient-to-b from-white via-bg/30 to-white"
    >
      {/* Ambient blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-[140px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-24 w-[560px] h-[560px] rounded-full bg-primary/15 blur-[140px] pointer-events-none"
      />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #0F172A 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Spotlight overlay — darkens scene around the card when in view */}
      <motion.div
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 55%, transparent 0%, rgba(15,23,42,0.04) 45%, rgba(15,23,42,0.10) 80%)",
        }}
        aria-hidden
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimatedSection className="section-header">
          <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.4em] uppercase mb-5">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
            <span className="gradient-text">Yorumlar</span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-secondary" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-ink mb-4 tracking-tight leading-[1.1]">
            Danışanlarımız <span className="gradient-text">Ne Diyor?</span>
          </h2>
          <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
        </AnimatedSection>

        {/* Carousel */}
        <div className="relative pt-8">
          {/* Side preview cards (large screens) */}
          <SidePreview side="left" data={tPrev} onClick={prev} />
          <SidePreview side="right" data={tNext} onClick={next} />

          {/* Giant watermark quote */}
          <span
            className="pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2 font-display select-none text-[14rem] leading-none font-black"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,194,168,0.10), rgba(123,97,255,0.10) 60%, transparent 80%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
            aria-hidden
          >
            &ldquo;
          </span>

          {/* Main card */}
          <div className="relative max-w-2xl mx-auto">
            {/* Outer glow */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-brand opacity-[0.18] blur-3xl" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 50, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -50, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={onDragEnd}
                whileHover={{ scale: 1.015 }}
                className="relative cursor-grab active:cursor-grabbing"
              >
                {/* Gradient border wrapper */}
                <div className="rounded-[2rem] p-[1.5px] bg-gradient-to-br from-primary/40 via-white/40 to-secondary/40">
                  <div className="relative rounded-[1.93rem] bg-white/75 backdrop-blur-2xl px-7 sm:px-12 pt-14 pb-10 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.25),inset_0_1px_0_0_rgba(255,255,255,0.8)] overflow-hidden">
                    {/* Inner glass shine */}
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/70 to-transparent"
                      aria-hidden
                    />

                    {/* Quote icon — floating with glow */}
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 -m-3 rounded-full bg-gradient-brand opacity-50 blur-xl animate-pulse-soft" />
                        <div className="relative w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-glow-teal ring-4 ring-white/80">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>

                    {/* Stars */}
                    <div className="flex gap-1.5 mb-7 justify-center">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <motion.svg
                          key={`${current}-${i}`}
                          initial={{ opacity: 0, scale: 0.5, y: -4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 280 }}
                          className="w-5 h-5 text-accent drop-shadow-[0_0_6px_rgba(255,181,71,0.55)]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </motion.svg>
                      ))}
                    </div>

                    {/* Quote text */}
                    <blockquote className="relative text-center text-ink text-[16px] sm:text-[17px] leading-[1.9] mb-9 max-w-xl mx-auto font-medium">
                      <span className="text-ink-light">&ldquo;{t.text}&rdquo;</span>
                    </blockquote>

                    {/* Divider */}
                    <div className="mx-auto w-12 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6" />

                    {/* Author */}
                    <div className="flex flex-col items-center gap-3">
                      <div className="relative">
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${t.grad} blur-md opacity-50`} />
                        <div className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${t.grad} p-[2px] shadow-medium`}>
                          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                            <span className={`font-bold text-sm bg-gradient-to-br ${t.grad} bg-clip-text text-transparent`}>
                              {t.initials}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="font-display font-semibold text-ink text-[15px]">
                          {t.name}
                        </p>
                        <p className="text-muted text-[12px] tracking-wide">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-5 mt-12 relative z-10">
            <NavButton onClick={prev} label="Önceki yorum" direction="left" />

            {/* Indicator */}
            <div className="flex gap-2 items-center px-4 py-2.5 rounded-full bg-white/70 backdrop-blur-md border border-white/60 shadow-soft">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === current
                      ? "bg-gradient-brand w-8 shadow-glow-teal"
                      : "bg-gray-300 w-2 hover:bg-gray-400"
                  }`}
                  aria-label={`Yorum ${i + 1}`}
                />
              ))}
            </div>

            <NavButton onClick={next} label="Sonraki yorum" direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sub-components ---------- */

function NavButton({
  onClick,
  label,
  direction,
}: {
  onClick: () => void;
  label: string;
  direction: "left" | "right";
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-label={label}
      className="relative w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-soft hover:shadow-medium hover:bg-white transition-all duration-300 text-ink flex items-center justify-center group"
    >
      <span className="absolute inset-0 rounded-full bg-gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <svg
        className="relative w-4 h-4 group-hover:text-white transition-colors"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.4}
      >
        {direction === "left" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        )}
      </svg>
    </motion.button>
  );
}

function SidePreview({
  side,
  data,
  onClick,
}: {
  side: "left" | "right";
  data: (typeof testimonials)[number];
  onClick: () => void;
}) {
  const positionClass =
    side === "left"
      ? "left-0 -translate-x-1/3"
      : "right-0 translate-x-1/3";
  return (
    <button
      onClick={onClick}
      aria-hidden
      tabIndex={-1}
      className={`hidden xl:block absolute top-1/2 -translate-y-1/2 ${positionClass} w-72 z-0 opacity-50 hover:opacity-70 transition-opacity duration-500 cursor-pointer`}
    >
      <div className="rounded-2xl p-[1px] bg-gradient-to-br from-white/60 via-white/20 to-white/10">
        <div className="rounded-[15px] bg-white/50 backdrop-blur-md p-5 shadow-soft blur-[1.5px]">
          <div className="flex gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} className="w-3 h-3 text-accent" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-ink-light text-[12px] leading-relaxed line-clamp-4">
            &ldquo;{data.text}&rdquo;
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${data.grad} flex items-center justify-center text-white text-[10px] font-bold`}>
              {data.initials}
            </div>
            <div>
              <p className="text-[12px] font-semibold text-ink leading-none">{data.name}</p>
              <p className="text-[10px] text-muted mt-0.5">{data.role}</p>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
