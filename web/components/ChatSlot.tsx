import { ChatWidget } from "./chat/ChatWidget";

/**
 * The single entry point for the chat assistant, rendered once in app/layout.tsx.
 * It owns the bottom-right corner: keep other fixed elements out of that area.
 * The widget itself lives in components/chat/.
 */
export function ChatSlot() {
  return <ChatWidget />;
}
