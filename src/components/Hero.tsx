"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-bg"
    >
      {/* Animated colored blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob bg-primary/35 w-[520px] h-[520px] -top-24 -right-32 animate-blob" />
        <div className="blob bg-secondary/30 w-[480px] h-[480px] top-1/3 -left-32 animate-blob-delayed" />
        <div className="blob bg-accent/25 w-[400px] h-[400px] -bottom-32 right-1/3 animate-blob-slow" />
        <div className="blob bg-rose-300/25 w-[300px] h-[300px] top-1/4 right-1/4 animate-float" />

        {/* subtle grid for depth */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-28 md:py-40 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/60 text-primary px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase mb-8 shadow-soft"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              DIR <span className="text-[10px] font-semibold tracking-wide">Floortime</span> Terapisti
            </motion.div>

            <h1 className="font-display text-[2.25rem] xs:text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-bold text-ink leading-[1.1] mb-6 sm:mb-8 tracking-tight">
              DIR{" "}
              <span className="text-xl sm:text-2xl lg:text-3xl font-semibold text-ink-light align-middle">Floortime</span>{" "}
              Terapisti{" "}
              <span className="gradient-text">Seymen Vanlı</span>
            </h1>

            <p className="text-[15px] text-ink-light leading-[1.85] mb-10 max-w-md">
              Merhaba, ben Dil ve Konuşma Terapisti Seymen Vanlı. Hacettepe
              Üniversitesi Dil ve Konuşma Terapisi Bölümü&apos;nden 2025 yılında
              mezun oldum. Lisans eğitimim süresince dil, konuşma, ses ve yutma
              bozuklukları alanlarında kapsamlı teorik ve klinik eğitimler aldım;
              hastane, klinik ve rehabilitasyon merkezlerinde gerçekleştirdiğim
              stajlar sayesinde farklı yaş grupları ve tanı profilleriyle çalışma
              deneyimi kazandım.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <motion.a
                href="https://wa.me/905522093838"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gradient"
              >
                Randevu Al
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.a>
              <motion.a
                href="#hizmetler"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline"
              >
                Hizmetleri İncele
              </motion.a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6">
              {[
                { icon: "🌐", text: "Online & Yüz Yüze Terapi" },
                { icon: "🔬", text: "Bilimsel Yaklaşım" },
                { icon: "👨‍👩‍👧‍👦", text: "Aile Odaklı Süreç" },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.12, duration: 0.5 }}
                  className="flex items-center gap-2 text-xs text-ink-light"
                >
                  <span className="text-sm">{badge.icon}</span>
                  <span>{badge.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Photo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[17rem] h-[22rem] sm:w-[22rem] sm:h-[30rem] lg:w-[24rem] lg:h-[32rem] group max-w-full">
              {/* Decorative gradient layers */}
              <div className="absolute -inset-4 bg-gradient-brand opacity-20 rounded-[2.5rem] blur-2xl group-hover:opacity-40 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-brand rounded-[2rem] rotate-3 scale-[1.02] opacity-90" />

              {/* Main image */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-elevated transition-transform duration-700 group-hover:scale-[1.03]">
                <Image
                  src="/seymen.jpg"
                  alt="Seymen Vanlı - DIR Floortime Terapisti"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 640px) 272px, (max-width: 1024px) 352px, 384px"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/30 to-transparent" />
              </div>

              {/* Badge — bottom left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-elevated border border-white/60"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center shadow-glow-teal">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ink leading-none">Terapist</p>
                    <p className="text-[10px] text-muted mt-0.5">Lisanslı & Sertifikalı</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
