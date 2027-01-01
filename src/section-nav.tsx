"use client"

import { useSyncExternalStore, type ReactNode } from "react"
import { NavLink } from "./site-header"

export type SectionNavItem = {
  /** Id of the section on the page. */
  id: string
  title: ReactNode
  icon?: ReactNode
}

function subscribe(onChange: () => void) {
  addEventListener("scroll", onChange, { passive: true })
  addEventListener("resize", onChange)
  return () => {
    removeEventListener("scroll", onChange)
    removeEventListener("resize", onChange)
  }
}

/** The last section that starts above 40 % of the window; at the end of the page the last one. */
function currentSection(items: SectionNavItem[]) {
  const { scrollHeight, clientHeight } = document.documentElement
  if (scrollY > 0 && scrollY + clientHeight >= scrollHeight - 2) return items.at(-1)?.id ?? null
  const line = clientHeight * 0.4
  const above = items.filter(({ id }) => {
    const section = document.getElementById(id)
    return section !== null && section.getBoundingClientRect().top <= line
  })
  return above.at(-1)?.id ?? null
}

/** Links to the sections of a page for `SiteHeader`; the section being read is highlighted. */
export function SectionNav({ items }: { items: SectionNavItem[] }) {
  const current = useSyncExternalStore(
    subscribe,
    () => currentSection(items),
    () => null
  )
  return items.map((item) => (
    <NavLink key={item.id} href={`#${item.id}`} active={item.id === current && "location"}>
      {item.icon}
      {item.title}
    </NavLink>
  ))
}
