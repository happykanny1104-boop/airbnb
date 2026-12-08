import type { Decorator, Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";

/**
 * The part has no background of its own: the white tile and the white label sit on a dark band
 * that belongs to the parent. The student chose --color-shade-02 (#222222) for it (plan §6, Q-04),
 * so the preview paints the whole canvas with that token. This is story chrome — ServiceTab.css
 * never paints a canvas.
 */
const darkBand: Decorator = (Story) => (
  <div
    style={{
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--color-shade-02)",
    }}
  >
    <Story />
  </div>
);

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  decorators: [darkBand],
  args: { label: "All", onClick: fn() },
  argTypes: {
    label: { control: "text" },
    icon: { control: false },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The declared value of one property in one rule of this part's CSS. Chromium snaps a fractional
 * border to whole CSS pixels, so a *used* border width cannot show the design's 1.5px — the
 * declaration can.
 */
function declaredIn(selector: string, property: string): string {
  const sheets = document.styleSheets;
  for (let sheet = 0; sheet < sheets.length; sheet += 1) {
    let rules: CSSRuleList;
    try {
      rules = sheets[sheet]!.cssRules;
    } catch {
      continue;
    }
    for (let index = 0; index < rules.length; index += 1) {
      const rule = rules[index];
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) return rule.style.getPropertyValue(property);
    }
  }
  return "";
}

/* Figma Status=Default (418:3148), 60×93: the root has no fill of its own, the tile is 62×62
   with radius 12 and padding 6 on --color-surface, the artwork box is 48×48 with no border, and
   the label is 16px / 400 / --color-on-primary. The part's height is not asserted: `line-height:
   normal` depends on the font that is actually available in this environment (plan §6). */
export const Default: Story = {
  args: { label: "All" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");

    // The label is the button's accessible name; the artwork stays decorative.
    await expect(canvas.getByRole("button", { name: "All" })).toBeInTheDocument();

    // One Tab stop, and it is this button.
    await userEvent.tab();
    await expect(tab).toHaveFocus();

    // Enter activates a real button, a click activates it again.
    await userEvent.keyboard("{Enter}");
    await userEvent.click(tab);
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    const root = getComputedStyle(tab);
    await expect(parseFloat(root.width)).toBe(60);
    await expect(root.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(root.rowGap).toBe("12px");

    const tile = getComputedStyle(tab.querySelector(".ds-service-tab__tile")!);
    await expect(parseFloat(tile.width)).toBe(62);
    await expect(parseFloat(tile.height)).toBe(62);
    await expect(tile.borderRadius).toBe("12px");
    await expect(tile.padding).toBe("6px");
    await expect(tile.backgroundColor).toBe("rgb(255, 255, 255)");

    const icon = getComputedStyle(tab.querySelector(".ds-service-tab__icon")!);
    await expect(parseFloat(icon.width)).toBe(48);
    await expect(parseFloat(icon.height)).toBe(48);
    await expect(icon.borderTopWidth).toBe("0px");

    const label = getComputedStyle(tab.querySelector(".ds-service-tab__label")!);
    await expect(parseFloat(label.fontSize)).toBe(16);
    await expect(label.fontWeight).toBe("400");
    await expect(label.color).toBe("rgb(255, 255, 255)");
  },
};

/* Figma Status=Hover (418:3147). Its only difference from Default is the tile background
   (#FCEDED, --color-pink-surface), and it is an event, so it lives on :hover — never on a prop
   (R02). As in IconButton's Hover story, a synthetic event cannot make a browser apply :hover,
   so this play proves what a play function can prove: the tile is white at rest and hovering
   repaints only — it never moves focus and never fires the action. The rgb(252, 237, 237) fill
   itself is read with a real Playwright pointer in the plan §10 pass. */
export const Hover: Story = {
  args: { label: "All" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    const tile = tab.querySelector(".ds-service-tab__tile")!;

    await expect(getComputedStyle(tile).backgroundColor).toBe("rgb(255, 255, 255)");

    await userEvent.hover(tab);
    await expect(tab).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();

    await userEvent.unhover(tab);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/* Figma Status=Selected (418:3149) — a persistent state, so it is the `selected` prop, not a
   pseudo-class. It publishes aria-pressed and adds ds-service-tab--selected, which draws the
   1.5px --color-pink-accent border, the 6px radius and the alpha 0.2 --color-pink-highlight fill
   on the icon box, clips the artwork to that box, and switches the label to Semibold 590.
   The tile stays --color-surface (Q-10). A click does not toggle selection: the parent owns it.
   This story replaces revision 1's AriaPressed story — one state, one cell (plan §10). */
export const Selected: Story = {
  args: { label: "All", selected: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");

    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(tab).toHaveClass("ds-service-tab--selected");

    const icon = getComputedStyle(tab.querySelector(".ds-service-tab__icon")!);
    // Figma draws a 1.5px border, and the CSS declares exactly that. Chromium snaps fractional
    // borders to whole CSS pixels — measured at device scale factors 1, 2 and 3, both
    // `calc(var(--border-width-thin) * 1.5)` and a literal `border-width: 1.5px` have a 1px *used*
    // border — so the declaration is what proves the design value here and the used width is only
    // bounded by it. Reported as a plan §10 difference; neither the plan nor the CSS was changed.
    // The shorthand is read because a `border` containing var() keeps its longhands unresolved.
    await expect(declaredIn(".ds-service-tab--selected .ds-service-tab__icon", "border"))
      .toBe("calc(var(--border-width-thin) * 1.5) solid var(--color-pink-accent)");
    await expect(parseFloat(icon.borderTopWidth)).toBeGreaterThanOrEqual(1);
    await expect(parseFloat(icon.borderTopWidth)).toBeLessThanOrEqual(1.5);
    await expect(icon.borderTopStyle).toBe("solid");
    await expect(icon.borderTopColor).toBe("rgb(199, 45, 101)");
    await expect(icon.borderRadius).toBe("6px");
    await expect(icon.backgroundColor).toBe("rgba(241, 164, 164, 0.2)");
    // The border is drawn inside the 48×48 box, so the part's outer box does not change.
    await expect(parseFloat(icon.width)).toBe(48);
    await expect(parseFloat(icon.height)).toBe(48);
    // The artwork fills that box's padding box and is clipped to radius 6 there — the source's own
    // inset-0 layer and clip. Figma's arithmetic gives 45×45 (48 − 2 × 1.5); the snapped 1px
    // border leaves 46×46, so both are accepted and the difference is reported.
    const artwork = getComputedStyle(tab.querySelector(".ds-service-tab__icon > svg")!);
    await expect(parseFloat(artwork.width)).toBeGreaterThanOrEqual(45);
    await expect(parseFloat(artwork.width)).toBeLessThanOrEqual(46);
    await expect(parseFloat(artwork.height)).toBeGreaterThanOrEqual(45);
    await expect(parseFloat(artwork.height)).toBeLessThanOrEqual(46);
    await expect(artwork.borderRadius).toBe("6px");
    // Q-10: the selected tile keeps --color-surface; #FCEDED belongs to Hover only.
    await expect(getComputedStyle(tab.querySelector(".ds-service-tab__tile")!).backgroundColor)
      .toBe("rgb(255, 255, 255)");
    const label = getComputedStyle(tab.querySelector(".ds-service-tab__label")!);
    await expect(label.fontWeight).toBe("590");
    await expect(parseFloat(label.fontSize)).toBe(16);
    await expect(label.color).toBe("rgb(255, 255, 255)");

    // Still one Tab stop in this state, and the ring stays white (Q-08, Q-11).
    await userEvent.tab();
    await expect(tab).toHaveFocus();
    await expect(getComputedStyle(tab).outlineColor).toBe("rgb(255, 255, 255)");

    await userEvent.click(tab);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(tab).toHaveAttribute("aria-pressed", "true");
    await expect(tab).toHaveClass("ds-service-tab--selected");
  },
};

/* Figma has no Disabled variant, so no disabled look is invented — the native attribute only.
   The hover rule is `.ds-service-tab:hover:not(:disabled)`, so a disabled tab must not light up;
   that tile background is read with a real Playwright pointer in the plan §10 pass. */
export const Disabled: Story = {
  args: { label: "All", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");

    await expect(tab).toBeDisabled();
    await userEvent.click(tab);
    await expect(args.onClick).not.toHaveBeenCalled();

    // A disabled button is out of the Tab order, so focus never lands on it.
    await userEvent.tab();
    await expect(tab).not.toHaveFocus();
  },
};

/* Figma has no Focus variant for this part. The ring is the student's decision (Q-08, kept white
   in Q-11): 2px --color-on-primary around the whole part, because --color-focus-ring (#222222)
   would be invisible on the #222222 band. An outline never resizes the box. */
export const Focus: Story = {
  args: { label: "All" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");

    await userEvent.tab();
    await expect(tab).toHaveFocus();

    const ring = getComputedStyle(tab);
    expect(ring.outlineStyle).toBe("solid");
    expect(parseFloat(ring.outlineWidth)).toBe(2);
    expect(ring.outlineColor).toBe("rgb(255, 255, 255)");
    expect(parseFloat(ring.outlineOffset)).toBe(2);
  },
};
