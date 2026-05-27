"use client";

import { motion } from "framer-motion";
import type { Message } from "./types";

/**
 * Lightweight markdown for **bold** within bot messages.
 */
function renderText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold gradient-text">
          {p.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export default function ChatBubble({ message }: { message: Message }) {
  const isBot = message.sender === "bot";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex ${isBot ? "justify-start" : "justify-end"}`}
    >
      <div
        className={
          isBot
            ? "max-w-[82%] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-white text-ink text-[14px] leading-relaxed shadow-soft border border-gray-100"
            : "max-w-[82%] px-4 py-2.5 rounded-2xl rounded-br-sm text-white text-[14px] leading-relaxed shadow-glow-indigo"
        }
        style={
          isBot
            ? undefined
            : { background: "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)" }
        }
      >
        {renderText(message.text)}
      </div>
    </motion.div>
  );
}
