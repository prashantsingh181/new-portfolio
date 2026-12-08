import { whatsappUrl } from "@/data/profile";

/** Generic chat-bubble icon (not the WhatsApp logo). */
export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5Z" />
      <path d="M9 10h.01M12 10h.01M15 10h.01" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Floating "Chat on WhatsApp" button, shown on every page.
 * A plain link (no client JS); the label collapses to an icon on small screens.
 */
export default function WhatsAppButton() {
  return (
    <aside aria-label="WhatsApp">
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-bg/80 p-3.5 text-sm font-medium text-fg shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-[#25D366] hover:bg-[#25D366]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 sm:px-5 sm:py-3 print:hidden"
    >
      <ChatIcon className="h-5 w-5 text-[#25D366]" />
      {/* visible from sm up; screen-reader-only on phones (icon-only button) */}
      <span className="sr-only sm:not-sr-only">Chat on WhatsApp</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
    </aside>
  );
}
