import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/lib/booking";
import styles from "./hero-booking-bar.module.css";

const bookingBenefits =
  "BEST PRICE ONLINE GUARANTEE | GUARANTEED POOL SIDE VIEW ROOM";

export function HeroBookingBar() {
  return (
    <div
      className={`${styles.bar} relative z-10 grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-stretch text-white md:min-h-10 md:grid-cols-[auto_minmax(0,1fr)_auto]`}
    >
      <Button
        asChild
        className="hidden h-full rounded-none bg-white px-6 text-base tracking-[0.22em] text-[#2c2420] hover:bg-white/90 focus-visible:ring-inset focus-visible:ring-[#2c2420] md:inline-flex"
      >
        <a href={bookingUrl}>BOOK WITH US</a>
      </Button>

      <div className="self-center overflow-hidden [container-type:inline-size]">
        <p className={`${styles.copy} px-3 py-2 text-center text-xs tracking-wider`}>
          {bookingBenefits}
        </p>
        <div
          className={`${styles.track} flex w-max text-xs text-white/90 antialiased tracking-[0.15em] sm:text-lg font-medium `}
          aria-hidden="true"
        >
          {[0, 1].map((group) => (
            <div key={group} className="flex min-w-[100cqi] justify-around">
              {[0, 1, 2].map((copy) => (
                <span key={copy} className="px-2 whitespace-nowrap">
                  {bookingBenefits} |
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <label className={`${styles.control} relative grid min-w-11 cursor-pointer place-items-center hover:bg-white/10`}>
        <input
          type="checkbox"
          className={`${styles.toggle} absolute inset-0 size-full cursor-pointer opacity-0`}
          aria-label="Pause scrolling booking benefits"
        />
        <Pause className="size-4" aria-hidden="true" />
        <Play className={`${styles.play} size-4`} aria-hidden="true" />
      </label>
    </div>
  );
}
