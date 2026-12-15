"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const HOLD_MS = 6000 // how long each photo stays
const FADE_MS = 1500 // how long one photo takes to fade into the next

/**
 * The About section's wide photo strip. With several photos they slowly crossfade, one after another.
 * The rotation only runs while the strip is on screen, and never for visitors who prefer reduced motion.
 */
export function AboutPhotos({ images }: { images: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (images.length < 2 || !visible) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setActive((i) => (i + 1) % images.length), HOLD_MS + FADE_MS)
    return () => window.clearInterval(id)
  }, [images.length, visible])

  return (
    // The first photo sets the strip's shape; the others lie exactly on top of it
    <div ref={ref} className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? "RIGO LED downlights" : ""}
          aria-hidden={i === 0 ? undefined : true}
          loading="lazy"
          style={{ transitionDuration: `${FADE_MS}ms, 1600ms` }}
          className={cn(
            "absolute inset-0 h-full w-full object-cover ease-out [transition-property:opacity,transform] group-hover:scale-[1.03]",
            i === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  )
}
