import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/**
 * Contact rapide (cahier des charges §5) :
 * - bouton WhatsApp flottant (desktop + mobile)
 * - barre mobile fixe : appel direct + devis
 */
export function FloatingActions() {
  return (
    <>
      <a
        href={site.contact.whatsappHref}
        target="_blank"
        rel="noopener"
        aria-label="Nous écrire sur WhatsApp"
        className="group fixed bottom-24 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white ring-4 ring-canvas transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-medium transition-[max-width] duration-300 group-hover:max-w-40 sm:inline">
          Écrire sur WhatsApp
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-mist bg-canvas p-3 sm:hidden">
        <a
          href={site.contact.phoneHref}
          className="flex items-center justify-center gap-2 rounded-[24px] border border-ink py-3 text-[15px] font-medium"
        >
          <PhoneIcon className="h-4.5 w-4.5" />
          Appeler
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center rounded-[24px] bg-gold py-3 text-[15px] font-medium text-ink"
        >
          Demander un devis
        </Link>
      </div>
    </>
  );
}
