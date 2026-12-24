"use client";

import { useState } from "react";
import { getConversationId, sendMessage } from "@/lib/chatApi";

export type Message = {
  id: string;
  role: "assistant" | "borrower";
  text: string;
  sentAt: number; // milliseconds since 1970, shown as a time like "4:05 pm"
};

const ERROR_TEXT = "Sorry, I couldn't reach the assistant.";

function makeMessage(role: Message["role"], text: string): Message {
  return { id: crypto.randomUUID(), role, text, sentAt: Date.now() };
}

export function useChat() {
  // LAB-NOTE: all chat state lives here, in memory. Reloading the page clears it.
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function requestReply(text: string) {
    setIsPending(true);
    setError(null);
    try {
      const { reply } = await sendMessage(getConversationId(), text);
      setMessages((prev) => [...prev, makeMessage("assistant", reply)]);
    } catch {
      // LAB-NOTE: any failure (network, timeout, bad response) ends up here.
      setError(ERROR_TEXT);
    } finally {
      setIsPending(false);
    }
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isPending) return;
    // LAB-NOTE: show the borrower's message straight away, then ask the backend for a reply.
    setMessages((prev) => [...prev, makeMessage("borrower", trimmed)]);
    void requestReply(trimmed);
  }

  // Resend the last borrower message without adding it to the list again.
  function retry() {
    const lastBorrowerMessage = messages.findLast((m) => m.role === "borrower");
    if (lastBorrowerMessage && !isPending) void requestReply(lastBorrowerMessage.text);
  }

  return { messages, isPending, error, send, retry };
}
