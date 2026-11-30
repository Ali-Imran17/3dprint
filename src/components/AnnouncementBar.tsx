export function AnnouncementBar() {
  return (
    <div className="bg-[#111827] text-slate-200 border-b border-slate-800 print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-y-1.5 px-4 py-2 text-xs sm:relative sm:flex-row sm:px-6 lg:px-8">
        {/* Centered Slogan */}
        <p className="flex items-center justify-center gap-2 text-center font-medium tracking-wide text-white">
          <span>OUR PRIDE. OUR UAE</span>
          <span role="img" aria-label="UAE Flag">
            🇦🇪
          </span>
          <span dir="rtl" lang="ar">
            إمارتنا. فخرنا
          </span>
        </p>

     
      </div>
    </div>
  );
}