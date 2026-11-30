import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="3DPRINTU.AE — Home"
      className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}
    >
      <span
        className={`inline-flex items-center rounded-md transition-opacity group-hover:opacity-90 ${
          variant === "dark" ? "bg-white px-2.5 py-1.5" : ""
        }`}
      >
        <Image
          src="/images/brand/logo.webp"
          alt="3DPRINTU.AE Logo"
          width={220}
          height={47}
          priority
          className="h-8 w-auto max-w-[155px] object-contain sm:h-11 sm:max-w-none"
        />
      </span>
    </Link>
  );
}
