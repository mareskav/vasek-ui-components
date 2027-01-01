import { Slot } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "./cn"

export type ContainerProps = ComponentProps<"div"> & {
  /** Style the single child (for example a `<main>`) instead of rendering a div. */
  asChild?: boolean
}

/** Centred column, 64rem wide with side padding. */
export function Container({ asChild, className, ...props }: ContainerProps) {
  const Component = asChild ? Slot.Root : "div"
  return (
    <Component
      className={cn("mx-auto box-border w-full max-w-5xl px-5 sm:px-8", className)}
      {...props}
    />
  )
}
