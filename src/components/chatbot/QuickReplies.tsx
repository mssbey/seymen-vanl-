"use client";

import { motion } from "framer-motion";
import type { QuickReply } from "./types";

export default function QuickReplies({
  replies,
  onSelect,
  disabled,
}: {
  replies: QuickReply[];
  onSelect: (reply: QuickReply) => void;
  disabled?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-wrap gap-2 pt-1"
    >
      {replies.map((r, i) => (
        <motion.button
          key={i}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          disabled={disabled}
          onClick={() => onSelect(r)}
          className="group inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink bg-white border border-primary/30 hover:border-transparent hover:text-white px-3.5 py-2 rounded-full shadow-soft hover:shadow-glow-teal transition-all duration-300 disabled:opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(white, white), linear-gradient(135deg, #00C2A8, #7B61FF)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
          onMouseEnter={(e) => {
            if (disabled) return;
            (e.currentTarget as HTMLButtonElement).style.backgroundImage =
              "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%), linear-gradient(135deg, #00C2A8, #7B61FF)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundImage =
              "linear-gradient(white, white), linear-gradient(135deg, #00C2A8, #7B61FF)";
          }}
        >
          {r.icon && <span>{r.icon}</span>}
          <span>{r.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
