import { brand } from "@/lib/brand";

export default function Logo({ size = "md" }) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  };
  return (
    <span className="flex items-center gap-1.5">
      <span className={`grid place-items-center rounded-lg bg-brand text-white ${size === "lg" ? "h-9 w-9" : "h-7 w-7"}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={size === "lg" ? "h-5 w-5" : "h-4 w-4"}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`font-bold tracking-tight text-ink ${sizes[size]}`}>
        {brand.logo.primary}
        <span className="text-brand"> {brand.logo.accent}</span>
      </span>
      {brand.logo.badge && (
        <span className="rounded-full bg-brand px-1.5 py-0.5 text-[9px] font-bold text-white">
          {brand.logo.badge}
        </span>
      )}
    </span>
  );
}
