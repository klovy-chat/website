"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function AnnouncementBanner() {
  const { lang } = useLanguage();

  const message =
    lang === "pl"
      ? "Żegnając obecny etap Klovy Chat."
      : "Saying goodbye to the current stage of Klovy Chat.";
  const linkText =
    lang === "pl" ? "Przeczytaj o co chodzi" : "Read what is changing";
  const ariaLabel =
    lang === "pl"
      ? "Przeczytaj szczegóły zakończenia obecnego etapu Klovy Chat"
      : "Read details about the end of the current Klovy Chat stage";

  return (
    <aside
      className="fixed inset-x-0 top-0 z-[70] h-14 sm:h-12 border-b border-white/10 bg-primary text-white shadow-[0_6px_24px_rgba(122,91,245,0.18)]"
      role="banner"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-wrap content-center items-center justify-center gap-x-2 gap-y-0.5 px-3 text-center text-xs font-medium sm:flex-nowrap sm:px-6 sm:text-sm">
        <span>{message}</span>
        <a
          href="/blog/saying-goodbye-to-klovy-chat"
          aria-label={ariaLabel}
          className="shrink-0 font-semibold text-[#ddd5ff] underline decoration-2 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          {linkText}
        </a>
      </div>
    </aside>
  );
}
