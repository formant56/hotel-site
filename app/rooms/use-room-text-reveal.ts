import { useSyncExternalStore } from "react";
import { useInView } from "@/hooks/use-in-view";

export const revealMotion = "motion-safe:animate-in fade-in ease-in-out";
export const revealOptions = { rootMargin: "0px 0px -64px", threshold: 0, triggerOnce: true };

const titleReveal = `${revealMotion} slide-in-from-bottom-12 duration-[1600ms]`;
const descriptionReveal = `${revealMotion} slide-in-from-bottom-12 duration-[2200ms]`;

function subscribeToViewportHeight(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

const getViewportHeight = () => window.innerHeight;
const getServerViewportHeight = () => 720;

export function useRoomTextReveal<Description extends HTMLElement>() {
  const viewportHeight = useSyncExternalStore(subscribeToViewportHeight, getViewportHeight, getServerViewportHeight);
  const { ref: containerRef, isInView: approaching } = useInView<HTMLElement>({
    ...revealOptions,
    rootMargin: "0px 0px 64px",
  });
  const { ref: titleRef, isInView: titleInView } = useInView<HTMLHeadingElement>({
    ...revealOptions,
    rootMargin: `0px 0px -${Math.round(viewportHeight * 0.4)}px`,
  });
  const { ref: descriptionRef, isInView: descriptionInView } = useInView<Description>({
    ...revealOptions,
    rootMargin: `0px 0px -${Math.round(viewportHeight * 0.44)}px`,
  });
  const pendingReveal = approaching ? "motion-safe:opacity-0" : "";

  return {
    containerRef,
    titleRef,
    descriptionRef,
    titleClassName: titleInView ? titleReveal : pendingReveal,
    descriptionClassName: descriptionInView ? descriptionReveal : pendingReveal,
    pendingReveal,
  };
}
