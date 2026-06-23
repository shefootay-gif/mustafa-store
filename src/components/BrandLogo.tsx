import { useTheme } from "@/providers/ThemeProvider";

type BrandLogoProps = {
  variant?: "full" | "mark";
  className?: string;
  showTagline?: boolean;
};

export default function BrandLogo({
  variant = "full",
  className = "",
  showTagline = false,
}: BrandLogoProps) {
  const isMark = variant === "mark";
  const { siteName } = useTheme();

  return (
    <div className={`inline-flex items-center gap-3 ${className}`} aria-label={siteName}>
      <svg
        width={isMark ? 48 : 52}
        height={isMark ? 48 : 52}
        viewBox="0 0 64 64"
        role="img"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_18px_rgba(255,192,203,0.35)]"
      >
        <defs>
          <linearGradient id="mustafaGold" x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.45" stopColor="#FFC0CB" />
            <stop offset="1" stopColor="#B37C87" />
          </linearGradient>
          <linearGradient id="mustafaCyan" x1="8" y1="8" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8A5C2" stopOpacity="0.9" />
            <stop offset="1" stopColor="#C0C0C0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="10" y="9" width="44" height="46" rx="14" fill="#3B1A24" stroke="url(#mustafaGold)" strokeWidth="2.4" />
        <path d="M20 42 L20 22 L32 35 L44 22 L44 42" fill="none" stroke="url(#mustafaGold)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 18 C32 10, 32 10, 44 18" fill="none" stroke="url(#mustafaCyan)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {!isMark && (
        <span className="leading-none">
          <span className="block text-[1.15rem] sm:text-[1.35rem] font-extrabold tracking-[0.16em] text-[#D4AF37]">
            {siteName}
          </span>
          <span className="mt-1 block text-[0.62rem] sm:text-[0.72rem] font-semibold tracking-[0.36em] text-[#F8FAFC]/85">
            STORE
          </span>
          {showTagline && (
            <span className="mt-2 block text-[0.68rem] font-medium tracking-[0.18em] text-[#C0C0C0]">
              PREMIUM TECH STORE
            </span>
          )}
        </span>
      )}
    </div>
  );
}
