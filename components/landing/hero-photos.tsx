"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function HeroPhotos() {
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const [paused, setPaused] = useState(false);
  const [showSecondPhoto, setShowSecondPhoto] = useState(false);
  const [secondPhotoRequested, setSecondPhotoRequested] = useState(false);
  const [secondPhotoReady, setSecondPhotoReady] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;

    // Keep the second image out of the initial page load.
    const timer = window.setInterval(() => {
      setSecondPhotoRequested(true);
      setShowSecondPhoto((isVisible) => !isVisible);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <>
      <Image
        src="/images/hero/1-1770422000726.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {secondPhotoRequested && (
        <Image
          src="/images/hero/3-1770422066866.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          onLoad={() => setSecondPhotoReady(true)}
          className="object-cover motion-safe:transition-opacity motion-safe:duration-1000"
          style={{ opacity: !reducedMotion && showSecondPhoto && secondPhotoReady ? 1 : 0 }}
        />
      )}
      {!reducedMotion && (
        <button
          type="button"
          className="absolute right-4 bottom-4 z-20 flex min-h-11 items-center gap-2 rounded-full bg-black/70 px-4 text-xs font-medium text-white hover:bg-black sm:right-6 sm:bottom-6"
          onClick={() => setPaused((isPaused) => !isPaused)}
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
          {paused ? "Play photos" : "Pause photos"}
        </button>
      )}
    </>
  );
}
