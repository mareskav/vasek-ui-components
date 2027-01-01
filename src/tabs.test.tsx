// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Tabs } from "./tabs"

const items = [
  { id: "a", title: "First" },
  { id: "b", title: "Second" }
]

function Controlled({ onSelect }: { onSelect: (id: string) => void }) {
  const [selected, setSelected] = useState("a")
  return (
    <Tabs
      label="Views"
      items={items}
      selected={selected}
      onSelect={(id) => {
        setSelected(id)
        onSelect(id)
      }}
    >
      panel
    </Tabs>
  )
}

function setup() {
  const onSelect = vi.fn()
  render(<Controlled onSelect={onSelect} />)
  return { onSelect, user: userEvent.setup() }
}

const tab = (name: string) => screen.getByRole("tab", { name })

afterEach(cleanup)

describe("Tabs selection", () => {
  it("reports a click on another tab once", async () => {
    const { onSelect, user } = setup()
    await user.click(tab("Second"))
    expect(onSelect.mock.calls).toEqual([["b"]])
  })

  it("reports a click on the open tab once", async () => {
    const { onSelect, user } = setup()
    await user.click(tab("First"))
    expect(onSelect.mock.calls).toEqual([["a"]])
  })

  it("reports an arrow key move once", async () => {
    const { onSelect, user } = setup()
    await user.tab()
    await user.keyboard("{ArrowRight}")
    expect(onSelect.mock.calls).toEqual([["b"]])
  })

  it("reports Enter on the open tab once", async () => {
    const { onSelect, user } = setup()
    await user.tab()
    await user.keyboard("{Enter}")
    expect(onSelect.mock.calls).toEqual([["a"]])
  })
})

describe("Tabs across gestures", () => {
  it("reports every press when going there and back", async () => {
    const { onSelect, user } = setup()
    await user.click(tab("Second"))
    await user.click(tab("First"))
    await user.click(tab("First"))
    expect(onSelect.mock.calls).toEqual([["b"], ["a"], ["a"]])
  })
})
