import { cn } from "@/lib/utils"

/**
 * Stands in for the picture of a product (or category) whose photos aren't ready yet:
 * a dark panel with a soft pool of light and the words "Coming Soon". Fills its parent.
 */
export function ComingSoonPanel({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-primary text-white select-none",
        className,
      )}
    >
      {/* A light switched on in a dark room */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,236,206,0.22),rgba(255,236,206,0.06)_55%,transparent)]"
      />
      <span
        className={cn(
          "relative font-medium tracking-tight text-white/95",
          size === "sm" && "text-[10px] leading-tight text-center uppercase tracking-[0.12em] px-1",
          size === "md" && "text-2xl sm:text-[1.7rem]",
          size === "lg" && "text-4xl xl:text-5xl",
        )}
      >
        Coming Soon
      </span>
      {size !== "sm" && (
        <span aria-hidden className={cn("relative mt-4 h-px bg-[rgb(251,146,60)]/70", size === "lg" ? "w-16" : "w-10")} />
      )}
    </div>
  )
}
