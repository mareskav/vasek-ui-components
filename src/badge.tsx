import type { ComponentProps } from "react"
import { cn } from "./cn"

export type BadgeProps = ComponentProps<"span">

/** Small outlined label, for example a status. */
export function Badge({ className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border border-solid border-ui-line px-2.5 py-0.5 text-xs text-ui-muted",
        className
      )}
      {...props}
    />
  )
}
