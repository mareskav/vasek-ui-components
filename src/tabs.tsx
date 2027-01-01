import { Tabs as TabsPrimitive } from "radix-ui"
import { useRef, type ReactNode } from "react"
import { cn } from "./cn"

export type TabItem = {
  id: string
  title: ReactNode
  /** Tooltip of the tab. */
  hint?: string
  /** Decoration before the title, such as a status dot. */
  marker?: ReactNode
  /** Read by screen readers after the title, for what the marker shows. */
  srText?: string
}

export type TabsProps = {
  items: TabItem[]
  selected: string
  onSelect: (id: string) => void
  /** Accessible name of the tab list. */
  label: string
  /** Gives the elements stable ids: `<prefix>-tab-<id>` and `<prefix>-panel-<id>`. */
  idPrefix?: string
  className?: string
  panelClassName?: string
  /** Content of the selected tab. */
  children: ReactNode
}

const TAB = cn(
  "flex-none inline-flex items-center gap-1.75 px-4.5 py-2.25 -mb-px cursor-pointer [font:inherit]",
  "rounded-none rounded-t-[10px] bg-transparent text-ui-muted border border-solid border-transparent border-b-0",
  "data-[state=inactive]:hover:bg-[color-mix(in_srgb,var(--ui-panel)_60%,transparent)]",
  "data-[state=inactive]:hover:text-ui-text",
  "data-[state=active]:bg-ui-panel data-[state=active]:border-ui-line",
  "data-[state=active]:border-b data-[state=active]:border-b-ui-panel",
  "data-[state=active]:text-ui-text data-[state=active]:font-semibold",
  "data-[state=active]:shadow-[inset_0_2px_0_var(--ui-accent)]",
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ui-accent focus-visible:outline-offset-2"
)

/** Controlled tab strip with the panel of the selected tab; arrow keys move the selection. */
export function Tabs(props: TabsProps) {
  const { items, selected, onSelect, label, idPrefix, className, panelClassName, children } = props
  // Without a prefix Radix generates matching ids itself.
  const tabId = (id: string) => (idPrefix ? { id: `${idPrefix}-tab-${id}` } : {})
  const panelId = (id: string) => `${idPrefix}-panel-${id}`
  // Radix reports a press on mousedown and again on focus; each gesture is passed on once.
  const reported = useRef<string | null>(null)
  const pressedOpen = useRef(false)
  const startGesture = (id: string) => {
    reported.current = selected
    pressedOpen.current = id === selected
  }
  const report = (id: string) => {
    reported.current = id
    onSelect(id)
  }
  const select = (id: string) => {
    if (reported.current !== id) report(id)
  }
  return (
    <TabsPrimitive.Root value={selected} onValueChange={select} className={className}>
      <TabsPrimitive.List
        aria-label={label}
        className="relative z-1 flex gap-0.5 -mb-px px-2 pb-px overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.id}
            value={item.id}
            {...tabId(item.id)}
            {...(idPrefix ? { "aria-controls": panelId(item.id) } : {})}
            title={item.hint}
            onPointerDownCapture={() => startGesture(item.id)}
            onKeyDownCapture={() => startGesture(item.id)}
            // Pressing the tab that is already open reports it too.
            onClick={() => {
              if (pressedOpen.current || reported.current !== item.id) report(item.id)
              pressedOpen.current = false
            }}
            className={TAB}
          >
            {item.marker}
            {item.title}
            {item.srText && <span className="sr-only">, {item.srText}</span>}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      <TabsPrimitive.Content
        value={selected}
        {...(idPrefix
          ? { id: panelId(selected), "aria-labelledby": `${idPrefix}-tab-${selected}` }
          : {})}
        tabIndex={undefined}
        className={cn(
          "bg-ui-panel border border-solid border-ui-line rounded-xl rounded-tl-none p-4",
          panelClassName
        )}
      >
        {children}
      </TabsPrimitive.Content>
    </TabsPrimitive.Root>
  )
}
