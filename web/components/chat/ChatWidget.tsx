"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { isDemoMode } from "@/lib/chatApi";
import { ChatIcon, CloseIcon, SendIcon } from "../Icons";
import { LogoMark } from "../Logo";
import { useChat, type Message } from "./useChat";

const MAX_LENGTH = 500;
const SUGGESTIONS = [
  "How much do I owe?",
  "When is my next EMI due?",
  "Send me a payment link",
  "What is the late payment fee?",
];
const timeFormat = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" });

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false); // hides the unread dot once opened
  const [draft, setDraft] = useState("");
  const { messages, isPending, error, send, retry } = useChat();

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Opening moves focus to the input; closing returns it to the launcher.
  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
    else if (hasOpened) launcherRef.current?.focus();
  }, [isOpen, hasOpened]);

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isPending, error, isOpen]);

  function toggle() {
    setIsOpen(!isOpen);
    setHasOpened(true);
  }

  function resizeInput() {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 96)}px`; // about three lines
  }

  function submit(e?: FormEvent) {
    e?.preventDefault();
    if (!draft.trim() || isPending) return;
    send(draft);
    setDraft("");
    requestAnimationFrame(resizeInput);
  }

  function onInputKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
  }

  const canSend = draft.trim().length > 0 && !isPending;

  return (
    <aside aria-label="Chat assistant">
      {isOpen && (
        <div
          id="chat-panel"
          role="dialog"
          aria-labelledby="chat-title"
          onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
          className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-canvas motion-safe:animate-rise sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-7rem)] sm:w-[380px] sm:rounded-2xl sm:border sm:border-line sm:shadow-2xl"
        >
          <header className="flex items-center gap-3 bg-primary px-4 py-3 text-white">
            <LogoMark className="h-9 w-9 shrink-0 rounded-[10px] ring-2 ring-white/40" />
            <div className="min-w-0 flex-1">
              <h2 id="chat-title" className="flex items-center gap-2 font-heading text-base font-bold text-white">
                FinEdge Assistant
                {isDemoMode && (
                  <span className="rounded-full bg-accent px-2 py-0.5 font-sans text-[11px] font-semibold text-ink">
                    Demo mode
                  </span>
                )}
              </h2>
              <p className="text-xs text-white/85">Usually replies in a few seconds</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </header>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
            {messages.length === 0 && (
              <div className="motion-safe:animate-rise">
                <Bubble role="assistant" text="Namaste! I'm the FinEdge Assistant. I can help with your dues, EMI dates and payments. What would you like to know?" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        send(s);
                        inputRef.current?.focus(); // the chips disappear, so keep focus in the panel
                      }}
                      className="rounded-full border border-primary/30 bg-white px-3 py-1.5 text-left text-sm font-medium text-primary hover:border-primary hover:bg-primary-light"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <Bubble key={m.id} role={m.role} text={m.text} sentAt={m.sentAt} />
            ))}

            {isPending && (
              <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3.5">
                <span className="sr-only">FinEdge Assistant is typing</span>
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    aria-hidden="true"
                    style={{ animationDelay: `${delay}ms` }}
                    className="h-2 w-2 rounded-full bg-muted motion-safe:animate-bounce"
                  />
                ))}
              </div>
            )}

            {error && (
              <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl bg-accent-light px-4 py-3 text-sm text-ink">
                <span className="flex-1">{error}</span>
                <button
                  type="button"
                  onClick={retry}
                  className="rounded-full border-2 border-primary px-3 py-1 font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  Try again
                </button>
              </div>
            )}
          </div>

          <form onSubmit={submit} className="border-t border-line bg-white px-3 pb-3 pt-3">
            <div className="flex items-end gap-2">
              <label htmlFor="chat-input" className="sr-only">Type your message</label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={draft}
                maxLength={MAX_LENGTH}
                onChange={(e) => {
                  setDraft(e.target.value);
                  resizeInput();
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Ask about your loan…"
                className="max-h-24 flex-1 resize-none rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm leading-5 text-ink placeholder:text-muted focus:border-primary"
              />
              <button
                type="submit"
                disabled={!canSend}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
              >
                <SendIcon className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 flex justify-between gap-2 px-1 text-[11px] text-muted">
              <span>AI assistant. Never share your OTP, PIN or password.</span>
              <span aria-hidden="true">{draft.length}/{MAX_LENGTH}</span>
            </p>
          </form>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className={`fixed bottom-4 right-4 z-50 h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-canvas hover:bg-primary-dark sm:bottom-6 sm:right-6 ${isOpen ? "hidden sm:flex" : "flex"}`}
      >
        {isOpen ? <CloseIcon className="h-6 w-6" /> : <ChatIcon className="h-7 w-7" />}
        {!hasOpened && (
          <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent" />
        )}
      </button>
    </aside>
  );
}

/** One chat bubble. Text is rendered as plain text, never as HTML. */
function Bubble({ role, text, sentAt }: { role: Message["role"]; text: string; sentAt?: number }) {
  const isBorrower = role === "borrower";
  return (
    <div className={`flex flex-col motion-safe:animate-rise ${isBorrower ? "items-end" : "items-start"}`}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isBorrower ? "rounded-br-sm bg-primary text-white" : "rounded-bl-sm border border-line bg-white text-ink"
        }`}
      >
        {/* LAB-NOTE: {text} is plain text. React escapes it, so HTML in a reply is never run. */}
        <span className="sr-only">{isBorrower ? "You said: " : "FinEdge Assistant said: "}</span>
        {text}
      </p>
      {sentAt !== undefined && (
        <span className="mt-1 px-1 text-[11px] text-muted">{timeFormat.format(sentAt)}</span>
      )}
    </div>
  );
}
