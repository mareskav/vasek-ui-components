import { Slot } from "radix-ui"
import type { ComponentProps, CSSProperties } from "react"
import { cn } from "./cn"

export type RevealProps = ComponentProps<"div"> & {
  /** Animate the single child instead of rendering a div. */
  asChild?: boolean
  /** `scroll` follows the scroll position, `load` plays once when the page opens. */
  on?: "scroll" | "load"
  /** Milliseconds before a `load` reveal starts, to let a group arrive one by one. */
  delay?: number
}

/** Fades its content in as it scrolls into view or on load (`effects.css`, no script). */
export function Reveal({ asChild, on = "scroll", delay, className, style, ...props }: RevealProps) {
  const Component = asChild ? Slot.Root : "div"
  return (
    <Component
      className={cn(on === "scroll" ? "ui-reveal" : "ui-arrive", className)}
      style={delay ? ({ "--ui-delay": `${delay}ms`, ...style } as CSSProperties) : style}
      {...props}
    />
  )
}

export type BackdropProps = Omit<ComponentProps<"div">, "children"> & {
  /** `aurora` is three moods of slowly moving lights that fade into each other. */
  variant?: "default" | "aurora"
}

/** Fixed page background of soft lights on `--ui-bg` (`effects.css`). */
export function Backdrop({ variant = "default", className, ...props }: BackdropProps) {
  const aurora = variant === "aurora"
  return (
    <div
      aria-hidden="true"
      className={cn("ui-backdrop", aurora && "ui-aurora", className)}
      {...props}
    >
      {aurora &&
        [1, 2, 3].map((scene) => (
          <div key={scene} className="ui-aurora-scene">
            <i />
            <i />
            <i />
          </div>
        ))}
    </div>
  )
}
