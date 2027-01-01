import type { ComponentProps } from "react"
import { cn } from "./cn"

export type TagProps = ComponentProps<"span">

/** Quiet filled label for a keyword or a technology. For a status use `Badge`. */
export function Tag({ className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-md px-2 py-0.5 text-[0.8125rem] leading-5 text-ui-text",
        "bg-[color-mix(in_srgb,var(--ui-muted)_12%,transparent)]",
        className
      )}
      {...props}
    />
  )
}
