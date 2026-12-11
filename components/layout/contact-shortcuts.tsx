import { CircleHelp, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { hotelEmail, hotelPhone } from "@/lib/contact";
import styles from "./contact-shortcuts.module.css";

const iconProps = { "aria-hidden": true, className: "size-6", strokeWidth: 1.5 } as const;

export function ContactShortcuts() {
  return (
    <nav aria-label="Hotel help and contact" className={styles.bar}>
      <Button asChild size="icon-lg" variant="ghost" className={`${styles.action} ${styles.faq}`}>
        <Link href="/faqs" aria-label="FAQs">
          <span className={styles.label}>FAQs</span>
          <CircleHelp {...iconProps} />
        </Link>
      </Button>
      <Button asChild size="icon-lg" variant="ghost" className={`${styles.action} ${styles.phone}`}>
        <a href={hotelPhone.href} aria-label={`Call May Beach Hotel at ${hotelPhone.shortcutLabel}`}>
          <span className={styles.label}>{hotelPhone.shortcutLabel}</span>
          <Phone {...iconProps} />
        </a>
      </Button>
      <Button asChild size="icon-lg" variant="ghost" className={`${styles.action} ${styles.email}`}>
        <a href={`mailto:${hotelEmail}`} aria-label={`Email May Beach Hotel at ${hotelEmail}`}>
          <span className={styles.label}>{hotelEmail}</span>
          <Mail {...iconProps} />
        </a>
      </Button>
    </nav>
  );
}
