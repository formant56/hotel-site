import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/lib/booking";
import styles from "./hero-booking-bar.module.css";

const bookingBenefits =
  "BEST PRICE ONLINE GUARANTEE | GUARANTEED POOL SIDE VIEW ROOM";

export function HeroBookingBar() {
  return (
    <div
      className={`${styles.bar} relative z-10 grid grid-cols-[auto_minmax(0,1fr)_auto] items-stretch bg-[#2c2420] text-[#f5f0eb]`}
    >
      <Button
        asChild
        className="h-full min-h-12 rounded-none bg-[#c4a87c] px-3 text-xs tracking-widest text-[#2c2420] hover:bg-[#f5f0eb] focus-visible:ring-inset focus-visible:ring-[#2c2420] sm:has-[>svg]:px-7"
      >
        <a href={bookingUrl}>
          BOOK WITH US <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>

      <div className="self-center overflow-hidden [container-type:inline-size]">
        <p className={`${styles.copy} px-3 py-2 text-center text-xs tracking-wider`}>
          {bookingBenefits}
        </p>
        <div
          className={`${styles.track} flex w-max text-xs font-medium tracking-widest`}
          aria-hidden="true"
        >
          {[0, 1].map((group) => (
            <div key={group} className="flex min-w-[100cqi] justify-around">
              {[0, 1, 2].map((copy) => (
                <span key={copy} className="px-4 whitespace-nowrap">
                  {bookingBenefits} |
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <label className={`${styles.control} relative grid min-w-12 cursor-pointer place-items-center border-l border-white/15 hover:bg-white/10`}>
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
