// STUDENT TASK: replace this placeholder with your chat widget.

import { ChatIcon } from "./Icons";

/**
 * An inert placeholder for the future chat assistant.
 * It is rendered once in app/layout.tsx and owns the bottom-right corner:
 * keep other fixed elements out of that area.
 * No state, no handlers, no network calls: clicking it does nothing.
 */
export function ChatSlot() {
  return (
    <aside
      aria-label="Chat assistant"
      className="group fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <span
        id="chat-slot-tooltip"
        role="tooltip"
        className="pointer-events-none absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      >
        Assistant coming soon
      </span>
      <button
        type="button"
        aria-label="Open chat assistant"
        aria-describedby="chat-slot-tooltip"
        title="Assistant coming soon"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-canvas hover:bg-primary-dark"
      >
        <ChatIcon className="h-7 w-7" />
      </button>
    </aside>
  );
}
