import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import {
  Backdrop,
  Badge,
  Button,
  Card,
  cn,
  Container,
  CopyButton,
  Heading,
  NavLink,
  PointerGlow,
  ProjectCard,
  Reveal,
  Section,
  SectionNav,
  SegmentedNav,
  SiteFooter,
  SiteHeader,
  Skeleton,
  SkipLink,
  SplitView,
  StatCard,
  StreamedText,
  Switch,
  Tabs,
  Tag,
  TextLink,
  themeScript,
  ThemeToggle,
  Typewriter
} from "./index"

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

describe("Button size", () => {
  it("keeps the compact default and drops the inherited font for lg", () => {
    expect(renderToStaticMarkup(<Button>Go</Button>)).toContain("px-2.5 py-1.5 [font:inherit]")
    const html = renderToStaticMarkup(<Button size="lg">Go</Button>)
    expect(html).toContain("h-11")
    expect(html).not.toContain("[font:inherit]")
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

describe("Heading", () => {
  it("keeps the outline level independent of the size", () => {
    expect(
      renderToStaticMarkup(
        <Heading level={1} size="sm">
          T
        </Heading>
      )
    ).toMatch(/^<h1 [^>]*text-sm[^>]*>T<\/h1>$/)
  })
})

describe("Section", () => {
  it("is named by its heading", () => {
    const html = renderToStaticMarkup(
      <Section id="work" title="Work" description="Intro">
        x
      </Section>
    )
    expect(html).toMatch(/^<section id="work" aria-labelledby="work-title"/)
    expect(html).toMatch(/<h2 [^>]*id="work-title"[^>]*>Work<\/h2>|<h2 id="work-title"/)
    expect(html).toContain("Intro")
  })
})

describe("SiteHeader", () => {
  it("wraps the links in a named navigation and keeps actions outside of it", () => {
    const html = renderToStaticMarkup(
      <SiteHeader brand={<b>B</b>} navLabel="Main" actions={<i>A</i>}>
        <NavLink href="#x">X</NavLink>
      </SiteHeader>
    )
    expect(html).toMatch(/<nav aria-label="Main"[^>]*><a [^>]*href="#x"[^>]*>X<\/a><\/nav>/)
    expect(html.indexOf("<i>A</i>")).toBeGreaterThan(html.indexOf("</nav>"))
  })
})

describe("SectionNav", () => {
  it("links to the sections and marks none before the browser takes over", () => {
    const html = renderToStaticMarkup(
      <SectionNav
        items={[
          { id: "a", title: "A" },
          { id: "b", title: "B" }
        ]}
      />
    )
    expect(html.match(/href="#[ab]"/g)).toEqual(['href="#a"', 'href="#b"'])
    expect(html).not.toContain("aria-current")
  })
})

describe("SegmentedNav", () => {
  it("marks the current item", () => {
    const html = renderToStaticMarkup(
      <SegmentedNav
        label="Language"
        items={[
          { href: "/", title: "CS", active: true },
          { href: "/en/", title: "EN", hrefLang: "en" }
        ]}
      />
    )
    expect(html).toContain('<nav aria-label="Language"')
    expect(html.match(/aria-current="page"/g)).toHaveLength(1)
    expect(html).toContain('hrefLang="en"')
  })
})

describe("StatCard", () => {
  it("shows the detail only when there is one", () => {
    expect(renderToStaticMarkup(<StatCard label="L" value="V" />).match(/<p /g)).toHaveLength(2)
    expect(
      renderToStaticMarkup(<StatCard label="L" value="V" detail="D" />).match(/<p /g)
    ).toHaveLength(3)
  })
})

describe("Reveal", () => {
  it("passes the delay to the load animation", () => {
    expect(
      renderToStaticMarkup(
        <Reveal on="load" delay={90}>
          x
        </Reveal>
      )
    ).toBe('<div class="ui-arrive" style="--ui-delay:90ms">x</div>')
  })
})

describe("ProjectCard", () => {
  it("has one link, on the title, and hides the repeated address", () => {
    const html = renderToStaticMarkup(
      <ProjectCard
        title="App"
        href="https://example.com/"
        linkLabel="example.com"
        status={<Badge>Live</Badge>}
        media={<img src="a.webp" alt="Preview" />}
      >
        <p>Text</p>
      </ProjectCard>
    )
    expect(html).toMatch(/<article .*<\/article>$/)
    expect(html.match(/<a /g)).toHaveLength(1)
    expect(html).toMatch(/<h3 [^>]*><a href="https:\/\/example.com\/"[^>]*>App<\/a><\/h3>/)
    expect(html).toMatch(/<p aria-hidden="true"[^>]*>example.com/)
  })
})

describe("TextLink", () => {
  it("adds the arrow only to external links", () => {
    expect(renderToStaticMarkup(<TextLink href="/">x</TextLink>)).not.toContain("<svg")
    expect(
      renderToStaticMarkup(
        <TextLink external href="/">
          x
        </TextLink>
      )
    ).toContain('<svg aria-hidden="true"')
  })
})

describe("Typewriter", () => {
  it("renders the whole text once and passes its length to the animation", () => {
    const html = renderToStaticMarkup(<Typewriter>Developer</Typewriter>)
    expect(html.match(/Developer/g)).toHaveLength(1)
    expect(html).toContain("--ui-steps:9")
  })
})

describe("SplitView", () => {
  it("keeps both layers in the page and describes the position of the seam", () => {
    const html = renderToStaticMarkup(
      <SplitView
        front={<p>surface</p>}
        back={<p>structure</p>}
        label="Move the seam"
        defaultValue={140}
        valueText={(percent) => `${percent} % surface`}
      />
    )
    expect(html).toContain("surface</p>")
    expect(html).toContain("structure</p>")
    expect(html).toContain("--ui-split:100%")
    expect(html).toContain('aria-label="Move the seam"')
    expect(html).toContain('aria-valuetext="100 % surface"')
  })
})

describe("small primitives", () => {
  it("render their element and accept classes", () => {
    expect(
      renderToStaticMarkup(
        <Container asChild className="max-w-3xl">
          <main>x</main>
        </Container>
      )
    ).toMatch(/^<main class="(?!.*max-w-5xl).*max-w-3xl/)
    expect(
      renderToStaticMarkup(
        <Reveal asChild>
          <li>x</li>
        </Reveal>
      )
    ).toBe('<li class="ui-reveal">x</li>')
    expect(renderToStaticMarkup(<Backdrop />)).toBe(
      '<div aria-hidden="true" class="ui-backdrop"></div>'
    )
    expect(renderToStaticMarkup(<Skeleton className="h-4" />)).toMatch(
      /^<div aria-hidden="true" class="ui-skeleton [^"]*h-4"/
    )
    expect(renderToStaticMarkup(<SiteFooter>x</SiteFooter>)).toMatch(/^<footer /)
    expect(renderToStaticMarkup(<Tag>CSS</Tag>)).toMatch(/^<span [^>]*>CSS<\/span>$/)
    expect(renderToStaticMarkup(<SkipLink href="#main">Skip</SkipLink>)).toContain("sr-only")
  })
})

describe("theme", () => {
  it("names the button by what a click does", () => {
    const html = renderToStaticMarkup(<ThemeToggle labels={{ toDark: "Dark", toLight: "Light" }} />)
    expect(html).toContain('aria-label="Dark"')
  })

  it.each([
    ["dark", false, undefined, "dark"],
    ["light", true, undefined, "light"],
    [null, true, undefined, "dark"],
    ["nonsense", false, undefined, "light"],
    [null, false, "dark", "dark"],
    ["light", false, "dark", "light"]
  ] as const)(
    "saved %s, system dark %s, initial %s: %s",
    (saved, systemDark, initial, expected) => {
      const setAttribute = vi.fn()
      new Function("localStorage", "matchMedia", "document", themeScript(initial))(
        { getItem: () => saved },
        () => ({ matches: systemDark }),
        { documentElement: { setAttribute } }
      )
      expect(setAttribute).toHaveBeenCalledWith("data-theme", expected)
    }
  )
})

describe("StreamedText", () => {
  it("keeps each line whole for screen readers and hides the chunks", () => {
    const html = renderToStaticMarkup(<StreamedText lines={["Hello there.", "Again"]} />)
    expect(html).toContain('<span class="sr-only select-none">Hello there. </span>')
    expect(html).toContain('<span aria-hidden="true">')
    expect(html.match(/ui-stream-last/g)).toHaveLength(1)
  })
})

describe("CopyButton", () => {
  it("offers to copy and announces the result", () => {
    const labels = { copy: "Copy", copied: "Copied", failed: "Failed" }
    const html = renderToStaticMarkup(<CopyButton text="x" labels={labels} />)
    expect(html).toContain('type="button"')
    expect(html).toContain('<span aria-live="polite">Copy</span>')
  })
})

describe("Backdrop aurora and PointerGlow", () => {
  it("are decoration only", () => {
    const aurora = renderToStaticMarkup(<Backdrop variant="aurora" />)
    expect(aurora.match(/ui-aurora-scene/g)).toHaveLength(3)
    expect(aurora).toContain('aria-hidden="true"')
    expect(renderToStaticMarkup(<Backdrop />)).not.toContain("ui-aurora")
    expect(renderToStaticMarkup(<PointerGlow />)).toContain('aria-hidden="true"')
  })
})
