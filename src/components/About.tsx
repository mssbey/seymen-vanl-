"use client";

import { motion } from "framer-motion";
import { AnimatedSection, StaggeredContainer, fadeInUp } from "./animations";

const cards = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
      </svg>
    ),
    title: "Eğitim",
    desc: "Hacettepe Üniversitesi Dil ve Konuşma Terapisi Bölümü lisans mezunu. Sürekli mesleki gelişim ve güncel bilimsel araştırmaları takip.",
    color: "teal",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0" />
      </svg>
    ),
    title: "Deneyim",
    desc: "Hacettepe Üniversitesi hastaneleri ve klinikleri ile özel eğitim ve rehabilitasyon merkezlerinde edinilmiş kapsamlı klinik deneyim.",
    color: "indigo",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
    title: "Yaklaşım",
    desc: "Kanıta dayalı, bireyselleştirilmiş terapi programları. Aile katılımını ön planda tutan bütüncül yaklaşım.",
    color: "amber",
  },
];

const colorMap: Record<string, { grad: string; text: string; glow: string }> = {
  teal: { grad: "from-primary to-secondary", text: "text-primary", glow: "shadow-glow-teal" },
  indigo: { grad: "from-secondary to-rose-400", text: "text-secondary", glow: "shadow-glow-indigo" },
  amber: { grad: "from-accent to-rose-400", text: "text-accent-dark", glow: "shadow-glow-amber" },
};

export default function About() {
  return (
    <section id="hakkimda" className="section-spacing gradient-section relative">
      {/* Ambient */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-100/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimatedSection className="section-header">
          <span className="inline-block gradient-text text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Hakkımda
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-8 tracking-tight">
            Profesyonel <span className="gradient-text">Terapi Hizmeti</span>
          </h2>
          <div className="max-w-2xl mx-auto space-y-5">
            <p className="text-ink-light text-[15px] leading-[1.85]">
              Mesleki çalışmalarımda gecikmiş konuşma, artikülasyon ve fonolojik
              bozukluklar, akıcılık bozuklukları (kekemelik ve hızlı bozuk konuşma),
              motor konuşma bozuklukları, ses bozuklukları, afazi ve yutma
              bozuklukları gibi dil ve konuşma terapisinin birçok alanında çocuk ve
              yetişkin danışanlarla çalışmaktayım.
            </p>
            <p className="text-ink-light text-[15px] leading-[1.85]">
              Terapi sürecini, her danışanın bireysel ihtiyaçlarını merkeze alan,
              bilimsel temelli, oyun temelli uygulamaları ve aile iş birliğini esas
              alan bir yaklaşımla yürütmekteyim. Kurum bünyesinde ve özel olarak yüz
              yüze terapi hizmeti sunmanın yanı sıra online terapi de
              gerçekleştirmekteyim.
            </p>
            <p className="text-ink-light text-[15px] leading-[1.85]">
              Amacım, danışanlarımın iletişim becerilerini güçlendirerek günlük
              yaşamda daha işlevsel ve bağımsız olmalarına katkı sağlamaktır.
            </p>
          </div>
        </AnimatedSection>

        <StaggeredContainer className="grid md:grid-cols-3 gap-7">
          {cards.map((card, i) => {
            const c = colorMap[card.color];
            return (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={`group card-modern gradient-border p-8`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} flex items-center justify-center text-white mb-6 ${c.glow} group-hover:scale-110 transition-transform duration-500`}>
                  {card.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-3 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-ink-light leading-relaxed text-sm">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </StaggeredContainer>
      </div>
    </section>
  );
}
