import { Slot } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "./cn"

export type CardProps = ComponentProps<"div"> & {
  /** Style the single child (for example an `<article>`) instead of rendering a div. */
  asChild?: boolean
}

/** Bordered panel on the `--ui-panel` colour. Spacing is up to the caller. */
export function Card({ asChild, className, ...props }: CardProps) {
  const Component = asChild ? Slot.Root : "div"
  return (
    <Component
      className={cn("rounded-2xl border border-solid border-ui-line bg-ui-panel p-6", className)}
      {...props}
    />
  )
}
