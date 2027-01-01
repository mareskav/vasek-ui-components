"use client"

import { useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react"
import { cn } from "./cn"

export type SplitViewProps = Omit<ComponentProps<"div">, "children" | "defaultValue"> & {
  /** Layer shown before the seam. It sets the size of the view. */
  front: ReactNode
  /** Layer of the same size, shown after the seam. */
  back: ReactNode
  /** Accessible name of the slider that moves the seam. */
  label: string
  /** Spoken position of the seam, given the visible share of `front` in percent. */
  valueText?: (percent: number) => string
  /** Visible share of `front` at the start, in percent. */
  defaultValue?: number
}

const clamp = (value: number) => Math.min(100, Math.max(0, value))

/**
 * Two layers of the same picture with a slanted seam between them that can be dragged, tapped or
 * moved with the arrow keys. With `effects.css` the seam slides in to its starting position.
 * Both layers stay readable for screen readers; they should hold no links or controls, because
 * the whole surface belongs to the seam.
 */
export function SplitView({
  front,
  back,
  label,
  valueText,
  defaultValue = 50,
  className,
  style,
  ...props
}: SplitViewProps) {
  const [value, setValue] = useState(() => clamp(defaultValue))
  const [touched, setTouched] = useState(false)
  const drag = useRef<{ id: number; x: number; moving: boolean } | null>(null)

  const move = (next: number) => {
    setTouched(true)
    setValue(clamp(next))
  }
  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    move(((event.clientX - box.left) / box.width) * 100)
  }

  return (
    <div
      className={cn(
        "ui-split relative isolate grid cursor-ew-resize touch-pan-y overflow-hidden select-none",
        !touched && "ui-split-intro",
        className
      )}
      style={{ "--ui-split": `${value}%`, ...style } as CSSProperties}
      {...props}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        // A finger may be about to scroll the page; its seam waits for a sideways move or a tap.
        const moving = event.pointerType === "mouse"
        drag.current = { id: event.pointerId, x: event.clientX, moving }
        event.currentTarget.setPointerCapture(event.pointerId)
        if (moving) follow(event)
      }}
      onPointerMove={(event) => {
        const current = drag.current
        if (current?.id !== event.pointerId) return
        if (!current.moving && Math.abs(event.clientX - current.x) < 6) return
        current.moving = true
        follow(event)
      }}
      onPointerUp={(event) => {
        if (drag.current?.id !== event.pointerId) return
        drag.current = null
        follow(event)
      }}
      onPointerCancel={() => {
        drag.current = null
      }}
    >
      <div className="col-start-1 row-start-1 min-w-0">{back}</div>
      <div className="ui-split-front col-start-1 row-start-1 min-w-0">{front}</div>
      <div aria-hidden="true" className="ui-split-seam absolute inset-0" />
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value)}
        aria-label={label}
        aria-valuetext={valueText?.(Math.round(value))}
        onChange={(event) => move(Number(event.target.value))}
        className="peer pointer-events-none absolute inset-0 m-0 size-full opacity-0"
      />
      <div
        aria-hidden="true"
        className={cn(
          "ui-split-handle absolute top-1/2 flex size-12 items-center justify-center rounded-full",
          "bg-ui-accent text-ui-on-accent",
          "peer-focus-visible:outline-3 peer-focus-visible:outline-solid peer-focus-visible:outline-offset-3",
          "peer-focus-visible:outline-ui-accent"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  )
}
