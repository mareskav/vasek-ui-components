"use client"

import { useEffect, useRef, type ComponentProps } from "react"
import { cn } from "./cn"

export type PointerGlowProps = Omit<ComponentProps<"div">, "children" | "ref">

/**
 * A soft light behind the page that trails the mouse (`effects.css`). Without a mouse it wanders
 * by itself, and with reduced motion it rests. Colours: `--ui-glow-1` to `--ui-glow-4`.
 */
export function PointerGlow({ className, ...props }: PointerGlowProps) {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const light = glow.current
    const follows = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    )
    if (!light || !follows.matches) return

    let frame = 0
    // It starts where the stylesheet has put it.
    const box = light.getBoundingClientRect()
    const radius = light.offsetWidth / 2
    const at = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
    const to = { ...at }

    const step = () => {
      at.x += (to.x - at.x) * 0.09
      at.y += (to.y - at.y) * 0.09
      light.style.translate = `${at.x - radius}px ${at.y - radius}px`
      const left = Math.abs(to.x - at.x) + Math.abs(to.y - at.y)
      frame = left > 0.5 ? requestAnimationFrame(step) : 0
    }
    const follow = (event: PointerEvent) => {
      to.x = event.clientX
      to.y = event.clientY
      frame ||= requestAnimationFrame(step)
    }

    window.addEventListener("pointermove", follow, { passive: true })
    return () => {
      window.removeEventListener("pointermove", follow)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={glow} aria-hidden="true" className={cn("ui-pointer-glow", className)} {...props} />
  )
}
