import type { ReactNode } from "react"
import { Card } from "./card"
import { cn } from "./cn"
import { Heading } from "./heading"
import { ArrowOut } from "./text-link"

export type ProjectCardProps = {
  title: ReactNode
  /** The whole card leads here. */
  href: string
  /** Readable address shown at the bottom of the card. */
  linkLabel: string
  /** Usually a `Badge`. */
  status?: ReactNode
  /** Image or other preview, cropped from the top to 16:10. */
  media?: ReactNode
  headingLevel?: 2 | 3 | 4
  className?: string
  children?: ReactNode
}

/** Article card with a preview, where the title link covers the whole card. */
export function ProjectCard(props: ProjectCardProps) {
  const { title, href, linkLabel, status, media, headingLevel = 3, className, children } = props
  return (
    <Card
      asChild
      className={cn(
        "group/card relative flex flex-col overflow-hidden rounded-xl p-0",
        "hover:border-[color-mix(in_srgb,var(--ui-accent)_55%,var(--ui-line))]",
        "hover:shadow-[0_16px_40px_-20px_color-mix(in_srgb,var(--ui-accent)_45%,transparent)]",
        "motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1",
        className
      )}
    >
      <article>
        {media && (
          <div
            className={cn(
              "ui-skeleton aspect-[16/10] overflow-hidden border-0 border-b border-solid border-ui-line",
              "[&>img]:block [&>img]:size-full [&>img]:object-cover [&>img]:object-top",
              "motion-safe:[&>img]:transition-transform motion-safe:[&>img]:duration-500",
              "motion-safe:group-hover/card:[&>img]:scale-[1.025]"
            )}
          >
            {media}
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <Heading level={headingLevel} size="md">
              <a
                href={href}
                className={cn(
                  "text-inherit no-underline after:absolute after:inset-0 after:rounded-xl after:content-['']",
                  "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2",
                  "focus-visible:after:outline-solid focus-visible:after:outline-ui-accent"
                )}
              >
                {title}
              </a>
            </Heading>
            {status && <div className="flex-none">{status}</div>}
          </div>
          {children}
          {/* The title is the link; this only shows where it leads. */}
          <p aria-hidden="true" className="mt-auto mb-0 pt-6 text-sm font-medium text-ui-accent">
            {linkLabel}
            <ArrowOut className="ml-1 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
          </p>
        </div>
      </article>
    </Card>
  )
}
