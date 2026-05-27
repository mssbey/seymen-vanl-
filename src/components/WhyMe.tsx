"use client";

import { motion } from "framer-motion";
import { AnimatedSection, StaggeredContainer, fadeInUp } from "./animations";

const reasons = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "Bilimsel Temelli Yaklaşım",
    desc: "Güncel araştırma ve kanıta dayalı yöntemlerle, en etkili terapi stratejilerini uyguluyorum.",
    grad: "from-primary to-secondary",
    glowColor: "rgba(0, 194, 168, 0.45)",
    accent: "#00C2A8",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Bireyselleştirilmiş Program",
    desc: "Her danışanın kendine özgü ihtiyaçlarına uygun, kişiselleştirilmiş terapi planları oluşturuyorum.",
    grad: "from-rose-400 to-secondary",
    glowColor: "rgba(123, 97, 255, 0.45)",
    accent: "#7B61FF",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Aile İş Birliği",
    desc: "Aileleri sürecin aktif bir parçası yaparak, terapinin etkinliğini en üst düzeye çıkarıyorum.",
    grad: "from-accent to-rose-400",
    glowColor: "rgba(255, 138, 76, 0.45)",
    accent: "#FF8A4C",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
    title: "Online + Yüz Yüze",
    desc: "Hem yüz yüze hem de online terapi seçenekleri ile esnek ve erişilebilir hizmet sunuyorum.",
    grad: "from-secondary to-primary",
    glowColor: "rgba(123, 97, 255, 0.4)",
    accent: "#7B61FF",
  },
];

// Asymmetric vertical offsets for staggered layout
const offsets = ["lg:mt-0", "lg:mt-10", "lg:mt-0", "lg:mt-10"];

export default function WhyMe() {
  return (
    <section className="section-spacing relative overflow-hidden bg-gradient-to-b from-white via-bg/40 to-white">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 -left-32 w-[480px] h-[480px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute bottom-0 -right-32 w-[520px] h-[520px] rounded-full bg-secondary/15 blur-[130px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full bg-accent/10 blur-[110px]" />
        {/* subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #0F172A 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimatedSection className="section-header">
          <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.4em] uppercase mb-5">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
            <span className="gradient-text">Neden Ben?</span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-secondary" />
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-ink mb-6 tracking-tight leading-[1.1]">
            Fark Yaratan <span className="gradient-text">Yaklaşım</span>
          </h2>
          <p className="text-ink-light text-[15px] max-w-lg mx-auto leading-relaxed">
            Danışanlarıma en kaliteli ve etkili hizmeti sunmak için sürekli gelişim
          </p>
        </AnimatedSection>

        <StaggeredContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className={`group relative ${offsets[i]}`}
            >
              {/* Outer ambient glow on hover */}
              <div
                className="pointer-events-none absolute -inset-2 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${reason.glowColor}, transparent 70%)`,
                }}
                aria-hidden
              />

              {/* Gradient border wrapper */}
              <div className="relative rounded-[1.5rem] p-[1px] bg-gradient-to-br from-white/90 via-white/40 to-white/10 group-hover:from-primary/40 group-hover:via-secondary/30 group-hover:to-accent/30 transition-all duration-700">
                {/* Glass card */}
                <div className="relative rounded-[1.43rem] bg-white/70 backdrop-blur-xl px-7 py-8 h-full overflow-hidden shadow-[0_8px_30px_-10px_rgba(15,23,42,0.08),inset_0_1px_0_0_rgba(255,255,255,0.6)] group-hover:shadow-[0_30px_60px_-20px_rgba(15,23,42,0.18),inset_0_1px_0_0_rgba(255,255,255,0.8)] transition-shadow duration-700">
                  {/* Watermark number */}
                  <span
                    className="pointer-events-none absolute -top-3 -right-1 font-display text-[6rem] leading-none font-black select-none"
                    style={{
                      background: `linear-gradient(135deg, ${reason.accent}26, transparent 70%)`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                    aria-hidden
                  >
                    0{i + 1}
                  </span>

                  {/* Icon with glow halo (no enclosing box style) */}
                  <div className="relative mb-7 inline-flex">
                    <span
                      className="absolute inset-0 -m-4 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle, ${reason.glowColor}, transparent 65%)`,
                      }}
                      aria-hidden
                    />
                    <span
                      className={`relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${reason.grad} text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
                    >
                      {reason.icon}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="relative font-display text-[17px] font-bold text-ink mb-3 tracking-tight leading-snug">
                    {reason.title}
                  </h3>

                  {/* Animated divider */}
                  <span
                    className={`block h-px w-10 mb-3 bg-gradient-to-r ${reason.grad} opacity-70 group-hover:w-16 transition-all duration-500`}
                    aria-hidden
                  />

                  {/* Description */}
                  <p className="relative text-ink-light text-[13.5px] leading-[1.75]">
                    {reason.desc}
                  </p>

                  {/* Hover arrow micro-interaction */}
                  <div className="relative mt-6 flex items-center justify-end">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                      style={{
                        borderColor: `${reason.accent}55`,
                        color: reason.accent,
                        background: `${reason.accent}0d`,
                      }}
                      aria-hidden
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </span>
                  </div>

                  {/* Inner top highlight (glass shine) */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent rounded-t-[1.43rem]"
                    aria-hidden
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </StaggeredContainer>
      </div>
    </section>
  );
}
