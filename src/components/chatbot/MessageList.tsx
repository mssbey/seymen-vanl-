"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import ChatBubble from "./ChatBubble";
import QuickReplies from "./QuickReplies";
import TypingIndicator from "./TypingIndicator";
import LeadForm from "./LeadForm";
import type { LeadPayload, Message, QuickReply } from "./types";

type Props = {
  messages: Message[];
  typing: boolean;
  onQuickReply: (reply: QuickReply, fromMessageId: string) => void;
  onLeadSubmit: (data: LeadPayload) => Promise<void>;
  defaultsForLead: Partial<LeadPayload>;
  /** id of the latest bot message — only that one shows quick replies / form */
  activeBotId?: string;
};

export default function MessageList({
  messages,
  typing,
  onQuickReply,
  onLeadSubmit,
  defaultsForLead,
  activeBotId,
}: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, typing]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth">
      <AnimatePresence initial={false}>
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-2">
            <ChatBubble message={msg} />
            {msg.id === activeBotId && msg.quickReplies && (
              <QuickReplies replies={msg.quickReplies} onSelect={(r) => onQuickReply(r, msg.id)} />
            )}
            {msg.id === activeBotId && msg.form === "lead" && (
              <LeadForm defaults={defaultsForLead} onSubmit={onLeadSubmit} />
            )}
          </div>
        ))}
      </AnimatePresence>
      {typing && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}
