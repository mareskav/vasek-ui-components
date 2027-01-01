import type { ComponentProps, ReactNode } from "react"
import { cn } from "./cn"
import { Heading } from "./heading"

export type SectionProps = Omit<ComponentProps<"section">, "title"> & {
  /** Anchor of the section; the heading gets `<id>-title` and names the section. */
  id: string
  title: ReactNode
  /** Short text under the heading. */
  description?: ReactNode
}

/** Page section with a level 2 heading, separated from the previous one by a line. */
export function Section({ id, title, description, className, children, ...props }: SectionProps) {
  const titleId = `${id}-title`
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "scroll-mt-16 border-0 border-t border-solid border-ui-line py-16 sm:py-20",
        className
      )}
      {...props}
    >
      <Heading id={titleId}>{title}</Heading>
      {description && (
        <p className="mt-3 mb-0 max-w-[65ch] leading-relaxed text-pretty text-ui-muted">
          {description}
        </p>
      )}
      {children}
    </section>
  )
}
