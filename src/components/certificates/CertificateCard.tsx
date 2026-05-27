"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Certificate } from "@/data/certificates";

type Props = {
  certificate: Certificate;
  index: number;
  onClick: () => void;
};

export default function CertificateCard({ certificate, index, onClick }: Props) {
  const [loaded, setLoaded] = useState(false);
  const isPdf = certificate.image.toLowerCase().endsWith(".pdf");

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative text-left bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-soft hover:shadow-elevated transition-all duration-500 cursor-zoom-in focus:outline-none focus:ring-4 focus:ring-primary/30"
      aria-label={`${certificate.title} sertifikasını büyüt`}
    >
      {/* Gradient border (visible on hover) */}
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          padding: "2px",
          background: "linear-gradient(135deg, #00C2A8, #7B61FF)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        aria-hidden
      />

      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-bg to-gray-100">
        {isPdf ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/10 via-white to-secondary/10">
            <div className="w-16 h-20 rounded-lg bg-white shadow-soft border border-gray-200 flex items-center justify-center">
              <span className="text-xs font-bold text-primary tracking-wider">PDF</span>
            </div>
            <span className="text-[11px] font-medium text-muted">Belgeyi görüntüle</span>
          </div>
        ) : (
          <>
            {!loaded && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100" />
            )}
            <Image
              src={certificate.image}
              alt={certificate.title}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onLoad={() => setLoaded(true)}
              className={`object-cover transition-all duration-700 group-hover:scale-110 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-5">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium backdrop-blur-md border border-white/30"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m-3-3h6" />
            </svg>
            Büyütmek için tıklayın
          </span>
        </div>

        {certificate.year && (
          <span className="absolute top-3 right-3 inline-flex items-center text-[11px] font-semibold text-ink bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-soft">
            {certificate.year}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="relative p-5">
        <h3 className="font-display font-semibold text-ink text-[15px] leading-snug line-clamp-2 group-hover:gradient-text transition-all">
          {certificate.title}
        </h3>
        <p className="mt-1.5 text-[13px] text-muted line-clamp-1">
          {certificate.institution}
        </p>
      </div>
    </motion.button>
  );
}
