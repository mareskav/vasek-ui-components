import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { Badge, Button, Card, cn, Switch, Tabs } from "./index"

const noop = () => {}

describe("cn", () => {
  it("lets the later conflicting class win", () => {
    expect(cn("px-2 text-ui-text", false, "px-4")).toBe("text-ui-text px-4")
  })
})

describe("Button", () => {
  it("does not submit forms unless asked to", () => {
    expect(renderToStaticMarkup(<Button>Go</Button>)).toContain('type="button"')
    expect(renderToStaticMarkup(<Button type="submit">Go</Button>)).toContain('type="submit"')
  })

  it("can style a link instead", () => {
    const html = renderToStaticMarkup(
      <Button asChild>
        <a href="/x">x</a>
      </Button>
    )
    expect(html).toMatch(/^<a [^>]*class="/)
    expect(html).not.toContain("type=")
  })
})

describe("Switch", () => {
  it("exposes its state and accessible name", () => {
    const html = renderToStaticMarkup(<Switch checked label="Mail" onCheckedChange={noop} />)
    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-checked="true"')
    expect(html).toContain('aria-label="Mail"')
  })
})

describe("Tabs", () => {
  it("links tabs and panel through the id prefix", () => {
    const html = renderToStaticMarkup(
      <Tabs
        label="Views"
        idPrefix="v"
        selected="a"
        onSelect={noop}
        items={[{ id: "a", title: "A" }]}
      >
        x
      </Tabs>
    )
    expect(html).toContain('id="v-tab-a"')
    expect(html).toContain('aria-controls="v-panel-a"')
    expect(html).toContain('id="v-panel-a"')
    expect(html).toContain('aria-labelledby="v-tab-a"')
  })

  it("renders the selected panel and the hidden state text", () => {
    const html = renderToStaticMarkup(
      <Tabs
        label="Views"
        selected="b"
        onSelect={noop}
        items={[
          { id: "a", title: "First" },
          { id: "b", title: "Second", srText: "needs attention" }
        ]}
      >
        panel body
      </Tabs>
    )
    expect(html).toContain('role="tablist"')
    expect(html).toContain("panel body")
    expect(html).toContain(", needs attention")
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1)
  })
})

describe("Card", () => {
  it("renders a div by default and styles the child with asChild", () => {
    expect(renderToStaticMarkup(<Card>x</Card>)).toMatch(/^<div [^>]*class="[^"]*bg-ui-panel/)
    const html = renderToStaticMarkup(
      <Card asChild className="p-2">
        <article>x</article>
      </Card>
    )
    expect(html).toMatch(/^<article [^>]*class="/)
    expect(html).toContain("p-2")
    expect(html).not.toContain("p-6")
  })
})

describe("Badge", () => {
  it("renders a span with the given text", () => {
    expect(renderToStaticMarkup(<Badge>Live</Badge>)).toMatch(/^<span [^>]*>Live<\/span>$/)
  })
})
