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
        <Link href="/faqs" aria-label="FAQs" title="FAQs">
          <CircleHelp {...iconProps} />
        </Link>
      </Button>
      <Button asChild size="icon-lg" variant="ghost" className={`${styles.action} ${styles.phone}`}>
        <a href={hotelPhone.href} aria-label="Call May Beach Hotel" title="Call May Beach Hotel">
          <Phone {...iconProps} />
        </a>
      </Button>
      <Button asChild size="icon-lg" variant="ghost" className={`${styles.action} ${styles.email}`}>
        <a href={`mailto:${hotelEmail}`} aria-label="Email May Beach Hotel" title="Email May Beach Hotel">
          <Mail {...iconProps} />
        </a>
      </Button>
    </nav>
  );
}
