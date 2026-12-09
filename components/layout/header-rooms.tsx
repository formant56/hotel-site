import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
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
                <span className={styles.roomPhoto}>
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(min-width: 100rem) 474px, (min-width: 64rem) 33vw, (min-width: 31rem) 160px, 33vw"
                    className={styles.roomImage}
                  />
                </span>
                <span className={styles.roomLabel}>
                  {name}
                  <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex items-center justify-between lg:mt-3 lg:justify-end">
          <Link
            href="/rooms"
            onNavigate={onNavigate}
            className="inline-flex min-h-11 items-center gap-2 text-sm text-[#68533f] underline underline-offset-4 lg:min-h-8"
          >
            View all rooms
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            popoverTarget={roomsPopoverId}
            popoverTargetAction="hide"
            aria-label="Close rooms"
            className="grid size-11 place-items-center lg:hidden"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
