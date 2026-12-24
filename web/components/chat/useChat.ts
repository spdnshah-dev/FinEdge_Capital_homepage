"use client";

import { useState } from "react";
import { getConversationId, sendMessage, type ChatTurn } from "@/lib/chatApi";

export type Message = {
  id: string;
  role: "assistant" | "borrower";
  text: string;
  sentAt: number; // milliseconds since 1970, shown as a time like "4:05 pm"
};

const ERROR_TEXT = "Sorry, I couldn't reach the assistant.";
const HISTORY_LENGTH = 10; // how many earlier messages to send with each new one

function makeMessage(role: Message["role"], text: string): Message {
  return { id: crypto.randomUUID(), role, text, sentAt: Date.now() };
}

/** Converts the latest messages into the { role, content } shape the backend expects. */
function toHistory(messages: Message[]): ChatTurn[] {
  return messages.slice(-HISTORY_LENGTH).map((m) => ({
    role: m.role === "borrower" ? "user" : "assistant",
    content: m.text,
  }));
}

export function useChat() {
  // LAB-NOTE: all chat state lives here, in memory. Reloading the page clears it.
  const [messages, setMessages] = useState<Message[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function requestReply(text: string, history: ChatTurn[]) {
    setIsPending(true);
    setError(null);
    try {
      const { reply } = await sendMessage(getConversationId(), text, history);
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
    void requestReply(trimmed, toHistory(messages));
  }

  // Resend the last borrower message without adding it to the list again.
  function retry() {
    const lastIndex = messages.findLastIndex((m) => m.role === "borrower");
    if (lastIndex === -1 || isPending) return;
    void requestReply(messages[lastIndex].text, toHistory(messages.slice(0, lastIndex)));
  }

  return { messages, isPending, error, send, retry };
}
