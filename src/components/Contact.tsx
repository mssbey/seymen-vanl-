"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "./animations";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" as const },
  }),
};

export default function Contact() {
  return (
    <section
      id="iletisim"
      className="relative py-28 lg:py-36 overflow-hidden bg-bg"
    >
      {/* Floating shapes */}
      <div className="blob bg-primary/15 w-[500px] h-[500px] top-20 -left-32 animate-blob" />
      <div className="blob bg-secondary/15 w-[480px] h-[480px] bottom-10 -right-32 animate-blob-delayed" />
      <div className="blob bg-accent/10 w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-blob-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center mb-20">
          <span className="inline-block gradient-text text-xs font-bold tracking-[0.3em] uppercase mb-4">
            İletişim
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-5 tracking-tight">
            Konum & <span className="gradient-text">İletişim</span>
          </h2>
          <p className="text-ink-light text-lg max-w-xl mx-auto leading-relaxed">
            Sorularınız için bize ulaşın, terapi sürecinizi birlikte planlayalım
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* LEFT — Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative h-[460px] lg:h-full lg:min-h-[600px] rounded-3xl overflow-hidden shadow-elevated border border-white/60 group">
              {/* Gradient frame on hover */}
              <div className="absolute -inset-1 bg-gradient-brand opacity-0 group-hover:opacity-30 blur-xl rounded-3xl transition-opacity duration-700 -z-10" />

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3043.7!2d29.5!3d40.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDA0JzQ4LjAiTiAyOcKwMzAnMDAuMCJF!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Konum haritası"
              />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/15 to-transparent pointer-events-none" />
              <div className="absolute top-5 left-5 glass rounded-xl px-4 py-2.5 shadow-medium">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-semibold text-ink tracking-wide">
                    Konumumuz
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Contact Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col justify-center gap-5"
          >
            {/* Address */}
            <motion.div
              custom={0}
              variants={fadeUp}
              className="group card-modern gradient-border p-7"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 min-w-[56px] rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-teal group-hover:scale-105 transition-transform duration-500">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-ink text-lg mb-2">
                    Adres
                  </h3>
                  <p className="text-ink-light leading-relaxed text-[14px]">
                    Altunkalp Özel Eğitim ve Rehabilitasyon Merkezi
                  </p>
                  <p className="text-ink-light leading-relaxed text-[14px]">
                    Cuma Mahallesi Ali Hatioğlu Sokak No:33
                  </p>
                  <p className="text-ink-light leading-relaxed text-[14px]">
                    İnegöl / Bursa
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.a
              href="tel:+905522093838"
              custom={1}
              variants={fadeUp}
              className="group card-modern gradient-border p-7 block"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 min-w-[56px] rounded-2xl bg-gradient-to-br from-secondary to-rose-400 flex items-center justify-center shadow-glow-indigo group-hover:scale-105 transition-transform duration-500">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ink text-lg mb-1">
                    Telefon
                  </h3>
                  <p className="gradient-text font-semibold text-[16px] mb-0.5">
                    +90 (552) 209 38 38
                  </p>
                  <p className="text-muted text-xs tracking-wide">
                    Hemen Ara →
                  </p>
                </div>
              </div>
            </motion.a>

            {/* Working Hours */}
            <motion.div
              custom={2}
              variants={fadeUp}
              className="group card-modern gradient-border p-7"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 min-w-[56px] rounded-2xl bg-gradient-to-br from-accent to-rose-400 flex items-center justify-center shadow-glow-amber group-hover:scale-105 transition-transform duration-500">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-ink text-lg mb-2">
                    Çalışma Saatleri
                  </h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-6 text-[14px]">
                      <span className="text-ink-light">Pazartesi – Cumartesi</span>
                      <span className="font-semibold text-ink">09:00 – 18:00</span>
                    </div>
                    <div className="flex items-center justify-between gap-6 text-[14px]">
                      <span className="text-ink-light">Pazar</span>
                      <span className="font-semibold text-rose-500">Kapalı</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mt-2">
              <motion.a
                href="https://wa.me/905522093838"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="btn-whatsapp flex-1"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp ile Yazın
              </motion.a>
              <motion.a
                href="tel:+905522093838"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline flex-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Hemen Arayın
              </motion.a>
            </motion.div>

            <motion.p
              custom={4}
              variants={fadeUp}
              className="text-center text-muted text-xs tracking-wide mt-1"
            >
              Online ve yüz yüze terapi hizmeti sunulmaktadır
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
