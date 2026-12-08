/* @ds-generated cdb47e7dc12c5b50 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: IconButton (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "./IconButton";

const onClick = fn();

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { label: "Profile", variant: "primary", size: "md", onClick },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    icon: { control: false },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const rowStyle = { display: "flex", gap: "calc(var(--spacing) * 3)", alignItems: "center" } as const;

/** Figma 414:1896 — Icon button=Default, Size=L, Type=Primary: gradient disc, white glyph. */
export const Primary: Story = {
  args: { variant: "primary", size: "lg" },
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-iconbutton");
    const win = button.ownerDocument.defaultView!;
    const style = win.getComputedStyle(button);
    const svg = button.querySelector("svg")!;

    await expect(button).toHaveAccessibleName("Profile");
    await expect(style.width).toBe("40px");
    await expect(style.height).toBe("40px");
    await expect(parseFloat(style.borderRadius)).toBeGreaterThanOrEqual(20);
    await expect(style.backgroundImage).toContain("url(");
    await expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(win.getComputedStyle(svg).color).toBe("rgb(255, 255, 255)");
    await expect(button.querySelectorAll("path")).toHaveLength(2);

    await userEvent.click(button);
    await expect(onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 393:9506 — Icon button=Default, Size=L, Type=Secondary: flat Neutral 02 disc, dark glyph. */
export const Secondary: Story = {
  args: { variant: "secondary", size: "lg" },
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-iconbutton");
    const win = button.ownerDocument.defaultView!;
    const style = win.getComputedStyle(button);
    const svg = button.querySelector("svg")!;

    await expect(style.width).toBe("40px");
    await expect(parseFloat(style.borderRadius)).toBeGreaterThanOrEqual(20);
    await expect(style.backgroundImage).toBe("none");
    await expect(style.backgroundColor).toBe("rgb(235, 235, 235)");
    await expect(win.getComputedStyle(svg).color).toBe("rgb(34, 34, 34)");

    await userEvent.click(button);
    await expect(onClick).toHaveBeenCalledTimes(1);
  },
};

export const Ghost: Story = {
  args: { variant: "ghost" },
};

export const Danger: Story = {
  args: { variant: "danger" },
};

/**
 * Figma 414:1903 / 393:9504 — Hover, Size=L. The fill lives on `:hover`, and a synthetic event
 * cannot make a browser apply `:hover`, so this story proves what a play function can prove:
 * hovering repaints only, it never moves focus and never fires the action. The gradient and
 * Neutral 04 fills themselves are read with a real pointer by `pnpm ai:verify IconButton`.
 */
export const Hover: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton {...args} variant="primary" size="lg" label="Profile (primary)" />
      <IconButton {...args} variant="secondary" size="lg" label="Profile (secondary)" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-iconbutton");
    const primary = buttons[0]!;
    const secondary = buttons[1]!;

    await userEvent.hover(primary);
    await userEvent.hover(secondary);
    await expect(primary).not.toHaveFocus();
    await expect(secondary).not.toHaveFocus();
    await expect(onClick).not.toHaveBeenCalled();

    await userEvent.unhover(primary);
    await userEvent.unhover(secondary);
    await expect(onClick).not.toHaveBeenCalled();
  },
};

/**
 * Figma 414:1910 / 393:9505 — Pressed, Size=L. One real press-and-hold-then-release cycle
 * (a single `pointer` call, because each call owns its own pointer device). It fires the action
 * exactly once, on release — the browser's own click semantics, not a state prop. The `:active`
 * fills are read by a real pointer in `pnpm ai:verify IconButton`.
 */
export const Pressed: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton {...args} variant="primary" size="lg" label="Profile (primary)" />
      <IconButton {...args} variant="secondary" size="lg" label="Profile (secondary)" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const primary = canvas.getAllByTestId("ds-iconbutton")[0]!;

    await userEvent.pointer([
      { target: primary, keys: "[MouseLeft>]" },
      { target: primary, keys: "[/MouseLeft]" },
    ]);
    await expect(onClick).toHaveBeenCalledTimes(1);
  },
};

/**
 * Figma 414:1924 / 393:9502 — Focus, Size=L. Reached with the keyboard, never with a state prop.
 * Figma draws the ring as a 44x44 node (2px dark line + 2px gap around a 36px disc); the approved
 * equivalent is a 2px outline at a 2px offset, so the outer focus bounds are 44x44 and the control
 * itself never resizes.
 */
export const Focus: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton {...args} variant="primary" size="lg" label="Profile (primary)" />
      <IconButton {...args} variant="secondary" size="lg" label="Profile (secondary)" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-iconbutton");
    const primary = buttons[0]!;
    const secondary = buttons[1]!;
    const win = primary.ownerDocument.defaultView!;

    await userEvent.tab();
    await expect(primary).toHaveFocus();
    const ring = win.getComputedStyle(primary);
    await expect(ring.outlineStyle).toBe("solid");
    await expect(ring.outlineWidth).toBe("2px");
    await expect(ring.outlineOffset).toBe("2px");
    await expect(ring.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(ring.width).toBe("40px");

    await userEvent.tab();
    await expect(secondary).toHaveFocus();
    await expect(win.getComputedStyle(secondary).outlineColor).toBe("rgb(34, 34, 34)");
  },
};

/**
 * Figma 414:1917 / 393:9503 / 402:87 — Disabled. Figma's disabled fills have no primitive in the
 * student palette, so the look stays the starter's and only the required native behaviour is
 * asserted here: no callback, and no place in the Tab order.
 */
export const Disabled: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton {...args} variant="primary" size="lg" label="Profile (disabled primary)" disabled />
      <IconButton {...args} variant="secondary" size="lg" label="Profile (disabled secondary)" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-iconbutton");
    const primary = buttons[0]!;
    const secondary = buttons[1]!;

    await expect(primary).toBeDisabled();
    await expect(secondary).toBeDisabled();
    await userEvent.click(primary);
    await userEvent.click(secondary);
    await expect(onClick).not.toHaveBeenCalled();

    await userEvent.tab();
    await expect(primary).not.toHaveFocus();
    await expect(secondary).not.toHaveFocus();
  },
};

/**
 * The fallback glyph from IconButton.tsx (plan revision 2, Q-09): with neither `icon` nor
 * `children` the component draws Figma's own person-in-circle artwork, and a caller-supplied
 * `icon` still replaces it, so the public API is unchanged.
 */
export const FallbackGlyph: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={rowStyle}>
      <IconButton variant="primary" size="lg" label="Profile" onClick={onClick} />
      <IconButton
        variant="secondary"
        size="lg"
        label="Add"
        onClick={onClick}
        icon={
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
          </svg>
        }
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("ds-iconbutton");
    const fallback = buttons[0]!;
    const overridden = buttons[1]!;
    const slot = fallback.querySelector("svg")!.parentElement!;
    const win = fallback.ownerDocument.defaultView!;

    await expect(fallback.querySelectorAll("path")).toHaveLength(2);
    await expect(slot).toHaveAttribute("aria-hidden", "true");
    await expect(fallback.querySelector("svg")).not.toHaveAttribute("tabindex");
    await expect(fallback.querySelector("g")).toHaveAttribute("transform", "translate(0.5 0.5)");
    await expect(parseFloat(win.getComputedStyle(fallback.querySelector("svg")!).width)).toBe(20);

    await expect(overridden.querySelectorAll("path")).toHaveLength(1);
    await expect(overridden).toHaveAccessibleName("Add");
  },
};

/** Every Figma variant side by side, to compare with Figma — Variant × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary","secondary","ghost","danger"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md","lg"] as const).map((size) => (
            <IconButton key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, active, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
