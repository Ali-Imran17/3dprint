import { SITE_CONFIG } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden sm:bottom-6 sm:right-6">
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with 3DPRINTU.AE on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#121b27] text-white shadow-lg ring-4 ring-[#121b27]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D4ED8] hover:shadow-xl focus:outline-none focus:ring-[#25D366]/40"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#121b27] opacity-25 animate-ping [animation-duration:2.6s]"
        />
        <svg
          className="relative h-7 w-7 fill-current"
          viewBox="0 0 32 32"
          aria-hidden="true"
        >
          <path d="M16.002 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.68-1.75A12.74 12.74 0 0 0 16 28.8c7.06 0 12.8-5.74 12.8-12.8S23.06 3.2 16.002 3.2Zm0 23.38c-2.06 0-4.07-.55-5.83-1.6l-.42-.25-3.96 1.04 1.06-3.86-.27-.4A10.55 10.55 0 0 1 5.42 16c0-5.83 4.75-10.58 10.58-10.58 5.84 0 10.58 4.75 10.58 10.58 0 5.83-4.74 10.58-10.58 10.58Zm5.8-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-[#111827] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
