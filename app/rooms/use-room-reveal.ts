import { useInView } from "@/hooks/use-in-view";

export function useRoomReveal<T extends HTMLElement>() {
  // Start just before the group enters so the content is readable as it scrolls into view.
  return useInView<T>({ rootMargin: "0px 0px 64px", threshold: 0, triggerOnce: true });
}
