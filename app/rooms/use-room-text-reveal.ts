import { useInView } from "@/hooks/use-in-view";

export const revealMotion = "motion-safe:animate-in fade-in ease-in-out";
export const revealOptions = { rootMargin: "0px 0px -64px", threshold: 0, triggerOnce: true };

const titleReveal = `${revealMotion} slide-in-from-bottom-12 duration-[1600ms]`;
const descriptionReveal = `${revealMotion} slide-in-from-bottom-12 duration-[2200ms]`;

export function useRoomTextReveal<Description extends HTMLElement>() {
  const { ref: containerRef, isInView: approaching } = useInView<HTMLElement>({
    ...revealOptions,
    rootMargin: "0px 0px 64px",
  });
  const { ref: titleRef, isInView: titleInView } = useInView<HTMLHeadingElement>({
    ...revealOptions,
    rootMargin: "0px 0px 0px",
  });
  const { ref: descriptionRef, isInView: descriptionInView } = useInView<Description>(revealOptions);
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
