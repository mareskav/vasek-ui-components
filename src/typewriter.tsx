import type { ComponentProps, CSSProperties } from "react"
import { cn } from "./cn"

export type TypewriterProps = Omit<ComponentProps<"span">, "children"> & {
  children: string
}

/**
 * One line of text that types itself once, with a cursor that blinks a few times and stays.
 * The text is in the markup from the start. The motion needs `effects.css`.
 */
export function Typewriter({ children, className, style, ...props }: TypewriterProps) {
  return (
    <span
      className={cn("ui-typewriter relative inline-block whitespace-nowrap pr-1.5", className)}
      style={{ "--ui-steps": children.length, ...style } as CSSProperties}
      {...props}
    >
      <span className="ui-typewriter-text inline-block">{children}</span>
      <span aria-hidden="true" className="ui-typewriter-track absolute inset-0">
        <span className="ui-typewriter-cursor absolute top-[0.15em] right-0 h-[1.15em] w-0.5 bg-ui-accent" />
      </span>
    </span>
  )
}
