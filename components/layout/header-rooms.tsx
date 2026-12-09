import Image from "next/image";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import type { Ref } from "react";
import { roomPreviews } from "@/lib/rooms";
import styles from "./header-menu.module.css";

export const roomsPopoverId = "header-rooms";

export function HeaderRooms({
  ref,
  onNavigate,
}: {
  ref: Ref<HTMLElement>;
  onNavigate: () => void;
}) {
  return (
    <nav ref={ref} id={roomsPopoverId} popover="auto" aria-label="Room types" className={styles.roomsPanel}>
      <div className="mx-auto max-w-400 px-4 py-3 sm:px-6 lg:px-8 lg:py-6 xl:px-16">
        <ul className="grid gap-2 lg:grid-cols-3 lg:gap-4 xl:gap-6">
          {Object.values(roomPreviews).map(({ name, roomHref, photo }) => (
            <li key={roomHref}>
              <Link href={roomHref} onNavigate={onNavigate} className={styles.roomCard}>
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(min-width: 100rem) 474px, (min-width: 64rem) 33vw, 100vw"
                  className={styles.roomImage}
                />
                <span className={styles.roomLabel}>{name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-1 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center lg:mt-3">
          <Link
            href="/rooms"
            onNavigate={onNavigate}
            className="col-start-2 inline-flex min-h-11 items-center justify-self-center gap-2 text-center text-xs tracking-[0.16em] hover:text-[#80603b] lg:min-h-8"
          >
            <ChevronRight aria-hidden="true" size={14} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0 rtl:-scale-x-100" />
            DISCOVER OUR ROOMS
          </Link>
          <button
            type="button"
            popoverTarget={roomsPopoverId}
            popoverTargetAction="hide"
            aria-label="Close rooms"
            className="col-start-3 grid size-11 place-items-center lg:hidden"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
