"use client";

import { motion } from "framer-motion";
import { AnimatedSection, StaggeredContainer, fadeInUp } from "./animations";

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    title: "Artikülasyon Bozukluğu",
    desc: "Seslerin doğru üretilememesi durumunda kapsamlı değerlendirme ve bireyselleştirilmiş terapi programı.",
    grad: "from-primary to-secondary",
    glow: "shadow-glow-teal",
    accent: "from-primary/0 via-primary/0 to-primary/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
      </svg>
    ),
    title: "Kekemelik",
    desc: "Akıcılık bozuklukları için kanıta dayalı tedavi yaklaşımları ve konuşma akıcılığını geliştirme programları.",
    grad: "from-rose-400 to-secondary",
    glow: "shadow-glow-rose",
    accent: "from-rose-400/0 via-rose-400/0 to-rose-400/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Gecikmiş Dil ve Konuşma",
    desc: "Dil ve konuşma gelişiminde gecikme yaşayan çocuklar için erken müdahale ve destekleyici terapi.",
    grad: "from-accent to-rose-400",
    glow: "shadow-glow-amber",
    accent: "from-accent/0 via-accent/0 to-accent/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "Apraksi",
    desc: "Konuşma apraksisi tedavisinde motor planlama egzersizleri ve ses üretimi çalışmaları.",
    grad: "from-secondary to-primary",
    glow: "shadow-glow-indigo",
    accent: "from-secondary/0 via-secondary/0 to-secondary/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "Afazi",
    desc: "İnme veya beyin hasarı sonrası dil ve iletişim becerilerinin yeniden kazanılması için rehabilitasyon.",
    grad: "from-emerald-400 to-primary",
    glow: "shadow-glow-emerald",
    accent: "from-emerald-400/0 via-emerald-400/0 to-emerald-400/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
    title: "Ses Bozuklukları",
    desc: "Ses kalitesi, tonu ve yüksekliğindeki problemlere yönelik değerlendirme ve ses terapisi.",
    grad: "from-violet-400 to-secondary",
    glow: "shadow-glow-purple",
    accent: "from-violet-400/0 via-violet-400/0 to-violet-400/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Yutma Bozuklukları",
    desc: "Yutma güçlükleri için değerlendirme, terapi ve güvenli beslenme stratejileri oluşturma.",
    grad: "from-coral-400 to-accent",
    glow: "shadow-glow-amber",
    accent: "from-coral-400/0 via-coral-400/0 to-coral-400/10",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Otizm",
    desc: "Otizm spektrum bozukluğunda iletişim ve dil becerilerinin geliştirilmesine yönelik uzman terapi.",
    grad: "from-sky-400 to-secondary",
    glow: "shadow-glow-indigo",
    accent: "from-sky-400/0 via-sky-400/0 to-sky-400/10",
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="section-spacing gradient-section-alt relative overflow-hidden">
      {/* Background blobs */}
      <div className="blob bg-primary/20 w-[500px] h-[500px] -top-32 -right-32 animate-blob-slow" />
      <div className="blob bg-secondary/15 w-[420px] h-[420px] bottom-0 -left-32 animate-blob-delayed" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimatedSection className="section-header">
          <span className="inline-block gradient-text text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Hizmetler
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-6 tracking-tight">
            Terapi <span className="gradient-text">Hizmetlerimiz</span>
          </h2>
          <p className="text-ink-light text-[15px] max-w-lg mx-auto leading-relaxed">
            Her bireyin ihtiyaçlarına özel, bilimsel temelli terapi programları
          </p>
        </AnimatedSection>

        <StaggeredContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group card-modern gradient-border p-7 cursor-pointer overflow-hidden"
            >
              {/* Subtle hover gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.grad} flex items-center justify-center text-white mb-5 ${service.glow} group-hover:scale-110 transition-transform duration-500`}>
                  {service.icon}
                </div>
                <h3 className="font-display text-[16px] font-semibold text-ink mb-2.5 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-ink-light text-[13px] leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggeredContainer>
      </div>
    </section>
  );
}
