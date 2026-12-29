import type { ComponentProps } from "react"
import { cn } from "./cn"

export type SkeletonProps = ComponentProps<"div">

/** Placeholder of content that is loading; the shimmer needs `effects.css`. Size it by class. */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "ui-skeleton rounded-lg bg-[color-mix(in_srgb,var(--ui-muted)_14%,transparent)]",
        className
      )}
      {...props}
    />
  )
}
