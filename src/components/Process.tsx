"use client";

import { motion } from "framer-motion";
import { AnimatedSection, StaggeredContainer, fadeInUp } from "./animations";

const steps = [
  {
    number: "01",
    title: "Değerlendirme",
    desc: "Kapsamlı dil ve konuşma değerlendirmesi ile mevcut durumun analizi",
    grad: "from-primary to-secondary",
    glow: "shadow-glow-teal",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Planlama",
    desc: "Bireyselleştirilmiş terapi planının oluşturulması ve hedeflerin belirlenmesi",
    grad: "from-secondary to-rose-400",
    glow: "shadow-glow-indigo",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Terapi Süreci",
    desc: "Düzenli terapi seansları ile hedeflere yönelik sistematik çalışma",
    grad: "from-accent to-rose-400",
    glow: "shadow-glow-amber",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Takip",
    desc: "İlerlemenin izlenmesi, programın güncellenmesi ve sürdürülebilir sonuçlar",
    grad: "from-emerald-400 to-primary",
    glow: "shadow-glow-emerald",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="surec" className="section-spacing gradient-section relative overflow-hidden">
      <div className="blob bg-secondary/15 w-[420px] h-[420px] top-1/2 -translate-y-1/2 -right-32 animate-blob-delayed" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimatedSection className="section-header">
          <span className="inline-block gradient-text text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Süreç
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-6 tracking-tight">
            Terapi <span className="gradient-text">Süreci</span>
          </h2>
          <p className="text-ink-light text-[15px] max-w-lg mx-auto leading-relaxed">
            Sistematik ve şeffaf bir süreçle, en etkili sonuçlara ulaşıyoruz
          </p>
        </AnimatedSection>

        <StaggeredContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Gradient connection line */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-primary via-secondary to-emerald-400 opacity-40 rounded-full" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="relative text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.08, transition: { duration: 0.3 } }}
                className={`relative z-10 w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${step.grad} flex items-center justify-center text-white ${step.glow} group-hover:animate-glow transition-all duration-500`}
              >
                {step.icon}
                {/* Glow ring */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${step.grad} blur-xl opacity-50 -z-10 group-hover:opacity-80 transition-opacity duration-500`} />
              </motion.div>

              <span className="inline-block gradient-text text-[10px] font-bold tracking-[0.25em] uppercase mb-2">
                Adım {step.number}
              </span>

              <h3 className="font-display text-lg font-semibold text-ink mb-2.5 tracking-tight">
                {step.title}
              </h3>
              <p className="text-ink-light text-[13px] leading-relaxed max-w-[200px] mx-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </StaggeredContainer>
      </div>
    </section>
  );
}
