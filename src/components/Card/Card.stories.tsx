/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "../Icon";
import { Text } from "../Text";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content." } },
  },
  args: { children: "Card" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/** Home2.png listing card: plain surface, gray media box, heart top-right, 5 dots, head row. */
export const Listing: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 76)" }}>
      <Card variant="plain" media="placeholder" mediaAction mediaDots={5} headRow>
        <IconButton variant="ghost" size="sm" label="Save this stay"><Icon name="heart" /></IconButton>
        <Text as="span" variant="body">Yongsan-gu, Seoul</Text>
        <Text as="span" variant="body-sm" tone="secondary">★ 4.98</Text>
        <Text as="span" variant="body-sm" tone="secondary">Itaewon H Hostel</Text>
        <Text as="span" variant="body-sm" tone="secondary">Dec 12 - 17</Text>
        <Text as="span" variant="body">$140 night</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const media = canvas.getByTestId("ds-card-media");
    const doc = card.ownerDocument;
    const win = doc.defaultView!;
    const probe = doc.createElement("span");
    probe.style.backgroundColor = "var(--color-fill-media)";
    media.parentElement!.append(probe);
    try {
      await expect(win.getComputedStyle(media).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
    } finally { probe.remove(); }
    const mediaBox = media.getBoundingClientRect();
    await expect(Math.round((mediaBox.width / mediaBox.height) * 100)).toBe(Math.round((303 / 287) * 100));
    const dots = canvas.getByTestId("ds-card-dots").children;
    await expect(dots).toHaveLength(5);
    const dotProbe = doc.createElement("span");
    dotProbe.style.backgroundColor = "var(--color-fill-dot)";
    const activeProbe = doc.createElement("span");
    activeProbe.style.backgroundColor = "var(--color-surface)";
    media.append(dotProbe, activeProbe);
    try {
      await expect(win.getComputedStyle(dots[0] as HTMLElement).backgroundColor).toBe(win.getComputedStyle(activeProbe).backgroundColor);
      await expect(win.getComputedStyle(dots[1] as HTMLElement).backgroundColor).toBe(win.getComputedStyle(dotProbe).backgroundColor);
      await expect(win.getComputedStyle(dots[4] as HTMLElement).backgroundColor).toBe(win.getComputedStyle(dotProbe).backgroundColor);
    } finally { dotProbe.remove(); activeProbe.remove(); }
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(card).boxShadow).toBe("none");
    await expect(canvas.getByTestId("ds-card-dots").children).toHaveLength(5);
    await expect(media.contains(canvas.getByRole("button"))).toBe(true);
    const head = canvas.getByTestId("ds-card-head");
    await expect(head.children).toHaveLength(2);
    await expect(win.getComputedStyle(head).justifyContent).toBe("space-between");
  },
};

/** Home2.png reservation card: surface, row layout, left thumbnail without an action. */
export const Reservation: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 90)" }}>
      <Card layout="row" media="placeholder">
        <Text as="span" variant="body-sm" tone="secondary">Your reservation</Text>
        <Text as="span" variant="body-sm" tone="secondary">CANCELED</Text>
        <Text as="span" variant="body">tiny house, tiny farm</Text>
        <Text as="span" variant="body-sm" tone="secondary">Reservation code: XMPQKAPZ6D</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const media = canvas.getByTestId("ds-card-media");
    const win = card.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(card).flexDirection).toBe("row");
    await expect(parseFloat(win.getComputedStyle(media).width)).toBe(parseFloat(win.getComputedStyle(card).getPropertyValue("--spacing")) * 27);
    await expect(media.children).toHaveLength(0);
    await expect(canvas.queryByTestId("ds-card-dots")).toBeNull();
  },
};

/** revision 6 scope: plain column with no media and no head row (Detail left column, feature bodies, sleep cards). */
export const PlainColumn: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 80)" }}>
      <Card variant="plain">
        <Text as="span" variant="body">Hosted in Yongsan-gu, Seoul, South Korea</Text>
        <Text as="span" variant="body-sm" tone="secondary">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const win = card.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(card).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(card).flexDirection).toBe("column");
    await expect(canvas.queryByTestId("ds-card-media")).toBeNull();
    await expect(canvas.queryByTestId("ds-card-head")).toBeNull();
  },
};

/** revision 5 scope: plain row with a row body (Detail feature rows). */
export const PlainRow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 100)" }}>
      <Card variant="plain" layout="row" bodyDirection="row">
        <Text as="span" variant="body">Top 10% of homes</Text>
        <Text as="span" variant="body-sm" tone="secondary">Highly ranked</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const win = card.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(card).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(canvas.getByTestId("ds-card-body")).flexDirection).toBe("row");
  },
};

/** revision 5 scope: plain column with a head row (Detail price rows). */
export const PriceRow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 60)" }}>
      <Card variant="plain" headRow>
        <Text as="span" variant="body-sm" tone="secondary">200 x 5 nights</Text>
        <Text as="span" variant="body-sm" tone="default">$1,000</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const head = canvas.getByTestId("ds-card-head");
    const win = head.ownerDocument.defaultView!;
    await expect(head.children).toHaveLength(2);
    await expect(win.getComputedStyle(head).justifyContent).toBe("space-between");
  },
};
export const SearchSurface: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 162)" }}>
      <Card layout="row" bodyDirection="row">
        <Text as="span" variant="body-sm">Where</Text>
        <Text as="span" variant="body-sm" tone="secondary">Search destinations</Text>
        <IconButton variant="primary" size="md" label="Search"><Icon name="typesearch" /></IconButton>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const win = card.ownerDocument.defaultView!;
    const probe = card.ownerDocument.createElement("span");
    probe.style.backgroundColor = "var(--color-surface-raised)";
    card.parentElement!.append(probe);
    try {
      await expect(win.getComputedStyle(card).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
    } finally { probe.remove(); }
    await expect(win.getComputedStyle(card).flexDirection).toBe("row");
    await expect(win.getComputedStyle(canvas.getByTestId("ds-card-body")).flexDirection).toBe("row");
    await expect(canvas.queryByTestId("ds-card-media")).toBeNull();
  },
};

/** Home2.png search bar revision 8: 4 equal slots with vertical hairlines, round button without a divider. */
export const SearchBar: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 320)" }}>
      <Card layout="row" bodyDirection="row" bodyEqual>
        <Card variant="plain" layout="row" bodyDirection="row" divided bodyEqual>
          <Card variant="plain">
            <Text as="span" variant="body-sm">Where</Text>
            <Text as="span" variant="body-sm" tone="secondary">Search destinations</Text>
          </Card>
          <Card variant="plain">
            <Text as="span" variant="body-sm">Check-in</Text>
            <Text as="span" variant="body-sm" tone="secondary">Add dates</Text>
          </Card>
          <Card variant="plain">
            <Text as="span" variant="body-sm">Check-out</Text>
            <Text as="span" variant="body-sm" tone="secondary">Add dates</Text>
          </Card>
          <Card variant="plain">
            <Text as="span" variant="body-sm">Who</Text>
            <Text as="span" variant="body-sm" tone="secondary">Add guests</Text>
          </Card>
        </Card>
        <IconButton variant="primary" size="md" label="Search"><Icon name="typesearch" /></IconButton>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = within(canvasElement).getAllByTestId("ds-card");
    const outer = cards[0]!;
    const slotsWrap = cards[1]!;
    const slots = cards.slice(2, 6);
    const win = outer.ownerDocument.defaultView!;
    const widths = slots.map((slot) => slot.getBoundingClientRect().width);
    await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
    await expect(win.getComputedStyle(slots[1] as HTMLElement).borderTopWidth).toBe("0px");
    for (const slot of slots.slice(1)) {
      await expect(win.getComputedStyle(slot as HTMLElement, "::before").width).toBe("1px");
    }
    await expect(win.getComputedStyle(slots[0] as HTMLElement, "::before").content).toBe("none");
    const button = within(canvasElement).getByRole("button");
    await expect(win.getComputedStyle(button, "::before").content).toBe("none");
    await expect(slotsWrap.getBoundingClientRect().width).toBeGreaterThan(button.getBoundingClientRect().width * 4);
  },
};

/** revision 9 scope: the reservation card's inner row — plain surface, row layout, left thumbnail, left-aligned body column. */
export const ReservationRow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 84)" }}>
      <Card variant="plain" layout="row" media="placeholder">
        <Text as="span" variant="body-sm" tone="secondary">CANCELED</Text>
        <Text as="span" variant="body">tiny house, tiny farm</Text>
        <Text as="span" variant="body-sm" tone="secondary">Reservation code: XMPQKAPZ6D</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const media = canvas.getByTestId("ds-card-media");
    const win = card.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(card).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(card).boxShadow).toBe("none");
    await expect(win.getComputedStyle(card).flexDirection).toBe("row");
    await expect(parseFloat(win.getComputedStyle(media).width)).toBe(parseFloat(win.getComputedStyle(card).getPropertyValue("--spacing")) * 27);
    await expect(win.getComputedStyle(canvas.getByTestId("ds-card-body")).flexDirection).toBe("column");
  },
};

/** Booking2.png summary 카드의 hairline 구분선 (revision 7). */
export const Divided: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 97)" }}>
      <Card variant="surface" divided>
        <Card variant="plain">
          <Text as="span" variant="body">Free cancellation</Text>
          <Text as="span" variant="body-sm" tone="secondary">Cancel before 21 January for a full refund.</Text>
        </Card>
        <Card variant="plain" headRow>
          <Text as="span" variant="body">Dates</Text>
          <Text as="span" variant="body-sm">22–24 Jan 2027</Text>
        </Card>
        <Card variant="plain" headRow>
          <Text as="span" variant="body">Guests</Text>
          <Text as="span" variant="body-sm">1 adult</Text>
        </Card>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const outer = within(canvasElement).getAllByTestId("ds-card")[0]!;
    const win = outer.ownerDocument.defaultView!;
    await expect(win.getComputedStyle(outer.children[0] as HTMLElement).borderTopWidth).toBe("0px");
    await expect(win.getComputedStyle(outer.children[1] as HTMLElement).borderTopWidth).toBe("1px");
    await expect(win.getComputedStyle(outer.children[2] as HTMLElement).borderTopWidth).toBe("1px");
  },
};

/** Booking2.png Rare-find 배너의 pink 표면 (revision 7). */
export const Highlight: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 97)" }}>
      <Card variant="highlight" layout="row" bodyDirection="row">
        <Text as="span" variant="body-sm">Rare find! This place is usually booked</Text>
        <Icon name="heart-filled" size="md" tone="inherit" decorative />
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-card");
    const win = card.ownerDocument.defaultView!;
    const probe = card.ownerDocument.createElement("span");
    probe.style.backgroundColor = "var(--color-surface-highlight)";
    card.parentElement!.append(probe);
    try {
      await expect(win.getComputedStyle(card).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
    } finally { probe.remove(); }
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("0px");
  },
};

/** Detail 번역 배너의 연회색 표면 + 위 hairline (revision 10). */
export const TranslationBanner: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div style={{ width: "calc(var(--spacing) * 163)" }}>
      <Card variant="muted" layout="row" bodyDirection="row">
        <Text as="span" variant="body-sm">Some info has been automatically translated.</Text>
        <Text as="span" variant="body-sm">Show original</Text>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId("ds-card");
    const win = card.ownerDocument.defaultView!;
    const probe = card.ownerDocument.createElement("span");
    probe.style.backgroundColor = "var(--color-fill-tertiary)";
    card.parentElement!.append(probe);
    try {
      await expect(win.getComputedStyle(card).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
    } finally { probe.remove(); }
    await expect(win.getComputedStyle(card).borderTopWidth).toBe("1px");
    await expect(win.getComputedStyle(card).borderBottomWidth).toBe("0px");
    await expect(win.getComputedStyle(card).boxShadow).toBe("none");
  },
};

/** Detail award 행의 4.98/487 사이 세로 hairline: plain + row + row body + divided, bodyEqual 없음 (revision 11). */
export const AwardScoreRow: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Card variant="plain" layout="row" bodyDirection="row" divided>
      <Card variant="plain">
        <Text as="span" variant="body">4.98</Text>
        <Text as="span" variant="body">★★★★★</Text>
      </Card>
      <Card variant="plain">
        <Text as="span" variant="body-sm" tone="secondary">487</Text>
        <Text as="span" variant="body-sm" tone="secondary">Reviews</Text>
      </Card>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const outer = within(canvasElement).getAllByTestId("ds-card")[0]!;
    const win = outer.ownerDocument.defaultView!;
    const kids = outer.querySelector(".ds-card__body--row")!.children;
    await expect(win.getComputedStyle(kids[0] as HTMLElement).paddingInlineStart).toBe("24px");
    await expect(win.getComputedStyle(kids[1] as HTMLElement, "::before").width).toBe("1px");
    await expect(win.getComputedStyle(kids[0] as HTMLElement).flexBasis).not.toBe("0px");
  },
};
