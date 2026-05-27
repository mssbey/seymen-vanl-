"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import CertificateCard from "./CertificateCard";
import CertificateModal from "./CertificateModal";
import { certificates as fallbackData, type Certificate } from "@/data/certificates";

export default function CertificatesSection() {
  const [items] = useState<Certificate[]>(fallbackData);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="sertifikalar"
      className="section-spacing relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #00C2A8 0%, transparent 70%)" }}
      />
      <div className="absolute bottom-10 -right-32 w-[28rem] h-[28rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #7B61FF 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-primary/20 text-primary text-xs font-semibold tracking-wide uppercase shadow-soft">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.39 4.84 5.34.78-3.86 3.77.91 5.31L12 14.27l-4.78 2.43.91-5.31L4.27 7.62l5.34-.78L12 2z" />
            </svg>
            Belgeler
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
            <span className="gradient-text">Sertifikalarımız</span>
          </h2>
          <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">
            Uzmanlığımızı belgeleyen resmi sertifikalar
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.map((cert, i) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              index={i}
              onClick={() => setOpenIndex(i)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <CertificateModal
        open={openIndex !== null}
        certificates={items}
        index={openIndex ?? 0}
        onClose={() => setOpenIndex(null)}
        onIndexChange={(next) => setOpenIndex(next)}
      />
    </section>
  );
}
