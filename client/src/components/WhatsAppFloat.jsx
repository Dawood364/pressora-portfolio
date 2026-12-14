import WhatsAppIcon from './WhatsAppIcon';
import { waLink } from '../lib/whatsapp';
import { siteConfig } from '../data/siteConfig';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${siteConfig.whatsappDisplay})`}
      className="group fixed bottom-5 right-5 z-[60] flex items-center sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat with me
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-wa opacity-30 [animation-duration:2.4s]" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
