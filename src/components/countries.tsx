import { COUNTRIES, type CountryId } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Simplified inline flag (no image request). */
export function Flag({ id, className }: { id: CountryId; className?: string }) {
  const cls = cn("inline-block h-5 w-[30px] flex-none rounded-[3px] ring-1 ring-black/10", className);
  if (id === "india") return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.5" fill="#000080" />
    </svg>
  );
  if (id === "qatar") return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden>
      <rect width="30" height="20" fill="#8a1538" />
      <path d="M0 0h8l2.6 1.11L8 2.22l2.6 1.11L8 4.44l2.6 1.11L8 6.67l2.6 1.11L8 8.89l2.6 1.11L8 11.11l2.6 1.11L8 13.33l2.6 1.11L8 15.56l2.6 1.11L8 17.78l2.6 1.11L8 20H0z" fill="#fff" />
    </svg>
  );
  return (
    <svg viewBox="0 0 30 20" className={cls} aria-hidden>
      <rect width="30" height="20" fill="#00732f" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <rect width="7.5" height="20" fill="#ff0000" />
    </svg>
  );
}

/** Country flags with names, India first. layout "row" or "grid" or "stack". */
export function CountryList({ layout = "stack", dark, className }: { layout?: "stack" | "row" | "grid"; dark?: boolean; className?: string }) {
  return (
    <ul className={cn(layout === "stack" && "space-y-2.5", layout === "row" && "flex flex-wrap gap-x-6 gap-y-2", layout === "grid" && "grid gap-4 md:grid-cols-3", className)}>
      {COUNTRIES.map((c) => (
        <li key={c.id} className={cn("flex items-center gap-3", layout === "grid" && "rounded-2xl border border-navy/10 bg-white p-6")}>
          <Flag id={c.id} className={layout === "grid" ? "h-7 w-[42px]" : ""} />
          <span className={cn("font-semibold", dark ? "text-white" : "text-navy", layout === "grid" && "text-lg")}>{c.name}</span>
        </li>
      ))}
    </ul>
  );
}
