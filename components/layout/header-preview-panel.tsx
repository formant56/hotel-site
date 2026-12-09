import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import styles from "./header-menu.module.css";

type PreviewLink = { name: string; href: string };

export function HeaderPreviewPanel({
  id,
  label,
  cards,
  overview,
  onNavigate,
}: {
  id: string;
  label: string;
  cards: readonly (PreviewLink & { photo: StaticImageData })[];
  overview: PreviewLink;
  onNavigate: () => void;
}) {
  return (
    <nav id={id} popover="auto" aria-label={label} className={styles.previewPanel}>
      <div className="mx-auto max-w-400 px-4 py-3 sm:px-6 lg:px-8 lg:py-6 xl:px-16">
        <ul className="grid gap-2 lg:grid-cols-3 lg:gap-4 xl:gap-6">
          {cards.map(({ name, href, photo }) => (
            <li key={href}>
              <Link href={href} onNavigate={onNavigate} className={styles.previewCard}>
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(min-width: 100rem) 474px, (min-width: 64rem) 33vw, 100vw"
                  className={styles.previewImage}
                />
                <span className={styles.previewLabel}>{name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-1 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center lg:mt-3">
          <Link
            href={overview.href}
            onNavigate={onNavigate}
            className="col-start-2 inline-flex min-h-11 items-center justify-self-center gap-2 text-center text-xs tracking-[0.16em] hover:text-[#80603b] lg:min-h-8"
          >
            <ChevronRight aria-hidden="true" size={14} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0 rtl:-scale-x-100" />
            {overview.name}
          </Link>
          <button
            type="button"
            popoverTarget={id}
            popoverTargetAction="hide"
            aria-label="Close preview"
            className="col-start-3 grid size-11 place-items-center lg:hidden"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
