"use client"

import { useEffect, useRef, type ComponentProps } from "react"
import { cn } from "./cn"

export type PointerGlowProps = Omit<ComponentProps<"div">, "children" | "ref">

/**
 * A soft light behind the page that trails the mouse (`effects.css`). Without a mouse it wanders
 * by itself, and with reduced motion it rests. Colours: `--ui-glow-1` to `--ui-glow-4`.
 * Render it after a `Backdrop`, which would otherwise cover it.
 */
export function PointerGlow({ className, ...props }: PointerGlowProps) {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const light = glow.current
    if (!light) return
    const follows = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    )

    let frame = 0
    let radius = 0
    const at = { x: 0, y: 0 }
    const to = { x: 0, y: 0 }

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

    // Follows the reader's settings and devices as they change.
    const apply = () => {
      window.removeEventListener("pointermove", follow)
      cancelAnimationFrame(frame)
      frame = 0
      light.style.translate = ""
      if (!follows.matches) return
      // It starts where the stylesheet has put it.
      const box = light.getBoundingClientRect()
      radius = light.offsetWidth / 2
      at.x = to.x = box.x + box.width / 2
      at.y = to.y = box.y + box.height / 2
      window.addEventListener("pointermove", follow, { passive: true })
    }

    apply()
    follows.addEventListener("change", apply)
    return () => {
      follows.removeEventListener("change", apply)
      window.removeEventListener("pointermove", follow)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={glow} aria-hidden="true" className={cn("ui-pointer-glow", className)} {...props} />
  )
}
