import { createRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "./Icon";
import type { IconName, IconSize, IconTone, IconProps } from "./Icon";

const names: IconName[] = ["add", "close", "search"];
/** Student assets from my-assets/icons, reviewed scope revision 3: page use at md/inherit/decorative. */
const studentNames: IconName[] = ["globe", "heart", "heart-filled", "back-arrow", "radio-on", "radio-off", "guest-favourite", "star", "typesearch", "typemenu", "typeprofile", "typeall", "typehomes", "typehotels", "typeexperiences", "typeservices", "facebook", "x", "instagram"];
const sizes: IconSize[] = ["sm", "md", "lg"];
const tones: IconTone[] = ["inherit", "default", "secondary"];
const rootRef = createRef<SVGSVGElement>();
const onClick = fn();
const onDisabledClick = fn();

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "add" },
  argTypes: {
    name: { control: "inline-radio", options: [...names, ...studentNames, "choose"] },
    size: { control: "inline-radio", options: sizes },
    tone: { control: "inline-radio", options: tones },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Checks the approved original's geometry and ARIA, and the standalone size and color worked out from tokens. */
async function checkIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  await expect(element).toHaveAttribute("viewBox", "0 0 16 16");
  await expect(element).toHaveAttribute("fill", "currentColor");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  await expect(element).not.toHaveAttribute("transform");
  if (decorative) {
    await expect(element).toHaveAttribute("aria-hidden", "true");
    await expect(element).not.toHaveAttribute("role");
    await expect(element).not.toHaveAttribute("aria-label");
  } else {
    await expect(element).not.toHaveAttribute("aria-hidden");
    await expect(element).toHaveAttribute("role", "img");
    await expect(element).toHaveAccessibleName(label!);
  }
  const path = element.querySelector("path")!;
  await expect(element.querySelectorAll("path")).toHaveLength(1);
  const starterPaths: Partial<Record<IconName, string>> = {
    add: "M8 3v10M3 8h10", close: "M4 4l8 8M12 4l-8 8", search: "M10.5 10.5L14 14",
  };
  const expectedD = starterPaths[name];
  if (expectedD !== undefined) await expect(path).toHaveAttribute("d", expectedD);
  await expect(path).toHaveAttribute("stroke", "currentColor");
  await expect(path).toHaveAttribute("stroke-width", name === "add" ? "1.6" : "1.5");
  await expect(path).toHaveAttribute("stroke-linecap", "round");
  await expect(path).not.toHaveAttribute("transform");
  if (name === "search") {
    const circle = element.querySelector("circle")!;
    await expect(element.querySelectorAll("circle")).toHaveLength(1);
    for (const [attr, value] of Object.entries({ cx: "7", cy: "7", r: "4.5", stroke: "currentColor", "stroke-width": "1.5", fill: "none" })) {
      await expect(circle).toHaveAttribute(attr, value);
    }
    await expect(path).not.toHaveAttribute("fill");
  } else {
    await expect(element.querySelector("circle")).toBeNull();
    await expect(path).toHaveAttribute("fill", "none");
  }
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const spacing = parseFloat(actual.getPropertyValue("--spacing"));
  const expectedSize = spacing * { sm: 3, md: 4, lg: 5 }[size];
  await expect(parseFloat(actual.width)).toBe(expectedSize);
  await expect(parseFloat(actual.height)).toBe(expectedSize);
  const probe = element.ownerDocument.createElement("span");
  probe.style.color = tone === "inherit" ? "inherit" : `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    await expect(actual.color).toBe(win.getComputedStyle(probe).color);
    await expect(win.getComputedStyle(element.ownerDocument.body).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
  }
  finally { probe.remove(); }
}

export const Default: Story = {
  render: (args) => <Icon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-icon") as unknown as SVGSVGElement;
    await expect(rootRef.current).toBe(element);
    await checkIcon(element, args);
    if (args.decorative !== false) await expect(canvas.queryByRole("img")).toBeNull();
  },
};

export const Close: Story = {
  args: { name: "close" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Search: Story = {
  args: { name: "search" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Assets: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {names.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(3);
    for (const [index, name] of names.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
  },
};

export const Sizes: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <Icon key={size} {...args} size={size} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, size] of sizes.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, size });
  },
};

export const Tones: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", color: "var(--color-text-secondary)" }}>
    {tones.map((tone) => <Icon key={tone} {...args} tone={tone} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, tone] of tones.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, tone });
  },
};

export const Meaningful: Story = {
  args: { name: "search", decorative: false, label: "Search" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkIcon(element, args);
  },
};

/** 3 names × 3 sizes × 3 tones × 2 modes (decorative / meaningful). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
    {names.flatMap((name) => sizes.flatMap((size) => tones.flatMap((tone) => [true, false].map((decorative) => (
      <div key={`${name}-${size}-${tone}-${decorative}`}>
        <Icon name={name} size={size} tone={tone} decorative={decorative} label={decorative ? undefined : `${name} ${size} ${tone}`} />
        {` ${name} / ${size} / ${tone} / ${decorative ? "decorative" : "meaningful"}`}
      </div>
    )))))}
  </div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(54);
    await expect(canvas.getAllByRole("img")).toHaveLength(27);
    let index = 0;
    for (const name of names) for (const size of sizes) for (const tone of tones) for (const decorative of [true, false]) {
      await checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size, tone, decorative, label: decorative ? undefined : `${name} ${size} ${tone}` });
    }
  },
};

/** Wrong input is checked in an isolated server render, so no error screen is left on the normal canvas. */
export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="add" />,
  play: async ({ canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "add" });
    const invalidNames = ["missing", "toString", "__proto__"];
    for (const name of invalidNames) {
      await expect(() => renderToStaticMarkup(<Icon name={name as IconName} />)).toThrow("name is not registered");
    }
    for (const label of [undefined, "", "   "]) {
      await expect(() => renderToStaticMarkup(<Icon name="search" decorative={false} label={label} />)).toThrow("non-empty label");
    }
    await expect(() => renderToStaticMarkup(<Icon name="add" label="중복 이름" />)).toThrow("label in decorative mode");
    await expect(() => renderToStaticMarkup(<Icon name="close" decorative={false} label="닫기" />)).not.toThrow();
  },
};

/** Uses only the existing public IconButton API. The slot size and color, click, Tab and disabled belong to the parent. */
export const WithIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {sizes.map((size) => <IconButton key={size} size={size} label={`Search ${size}`} icon={<Icon name="search" />} onClick={onClick} />)}
    <IconButton disabled label="Search (disabled)" icon={<Icon name="search" />} onClick={onDisabledClick} />
    <IconButton label="Next action" icon={<Icon name="add" />} onClick={onClick} />
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(5);
    await expect(canvas.queryByRole("img")).toBeNull();
    for (const [index, button] of buttons.entries()) {
      const svg = button.querySelector("svg")!;
      const slot = svg.parentElement!;
      const win = button.ownerDocument.defaultView!;
      const expectedSize = parseFloat(win.getComputedStyle(button).getPropertyValue("--spacing")) * (index === 2 ? 5 : 4);
      await expect(parseFloat(win.getComputedStyle(svg).width)).toBe(expectedSize);
      await expect(parseFloat(win.getComputedStyle(svg).height)).toBe(expectedSize);
      await expect(svg.getBoundingClientRect().width).toBe(slot.getBoundingClientRect().width);
      await expect(win.getComputedStyle(svg).color).toBe(win.getComputedStyle(button).color);
      await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
      await expect(svg).toHaveAttribute("aria-hidden", "true");
      await expect(svg).not.toHaveAttribute("tabindex");
      await userEvent.click(button);
    }
    await expect(onClick).toHaveBeenCalledTimes(4);
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await expect(buttons[3]).toBeDisabled();
    buttons[0]!.focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[2]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[4]).toHaveFocus();
  },
};

/** Checks a student asset's own geometry and colors (revision 3 scope: md/inherit/decorative). */
async function checkStudentIcon(element: SVGSVGElement, name: IconName) {
  const specs: Partial<Record<IconName, { viewBox: string; paths: number; raster?: boolean }>> = {
    globe: { viewBox: "0 0 48 48", paths: 0, raster: true },
    typeall: { viewBox: "0 0 48 48", paths: 0, raster: true },
    typehomes: { viewBox: "0 0 48 48", paths: 0, raster: true },
    typehotels: { viewBox: "0 0 48 48", paths: 0, raster: true },
    typeexperiences: { viewBox: "0 0 48 48", paths: 0, raster: true },
    typeservices: { viewBox: "0 0 48 48", paths: 0, raster: true },
    heart: { viewBox: "0 0 24 24", paths: 1 },
    "heart-filled": { viewBox: "0 0 22 20", paths: 1 },
    "back-arrow": { viewBox: "0 0 44 44", paths: 2 },
    "radio-on": { viewBox: "0 0 24 24", paths: 0 },
    "radio-off": { viewBox: "0 0 24 24", paths: 0 },
    "guest-favourite": { viewBox: "0 0 20 20", paths: 2 },
    star: { viewBox: "0 0 10 10", paths: 1 },
    typesearch: { viewBox: "0 0 24 24", paths: 2 },
    typemenu: { viewBox: "0 0 24 24", paths: 1 },
    typeprofile: { viewBox: "0 0 24 24", paths: 2 },
    facebook: { viewBox: "0 0 16 16", paths: 1 },
    x: { viewBox: "0 0 16 16", paths: 1 },
    instagram: { viewBox: "0 0 16 16", paths: 1 },
  };
  const spec = specs[name]!;
  await expect(element).toHaveAttribute("viewBox", spec.viewBox);
  await expect(element).toHaveAttribute("fill", "currentColor");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  await expect(element).toHaveAttribute("aria-hidden", "true");
  await expect(element).not.toHaveAttribute("role");
  await expect(element).not.toHaveAttribute("aria-label");
  await expect(element.querySelectorAll("path")).toHaveLength(spec.paths);
  if (spec.raster) {
    await expect(element.querySelector("rect")).not.toBeNull();
    await expect(element.querySelector("image")).not.toBeNull();
  }
  if (name === "radio-on" || name === "radio-off") {
    const circle = element.querySelector("circle")!;
    await expect(circle).not.toBeNull();
    await expect(circle).toHaveAttribute("fill", "#FFFFFF");
    await expect(circle).toHaveAttribute("stroke", name === "radio-on" ? "#222222" : "#DDDDDD");
  }
  for (const [index, path] of element.querySelectorAll("path").entries()) {
    if (name === "heart") {
      await expect(path).toHaveAttribute("fill", "#222222");
      await expect(path).toHaveAttribute("fill-opacity", "0.3");
      await expect(path).toHaveAttribute("stroke", "#FFFFFF");
      await expect(path).toHaveAttribute("stroke-width", "2");
    } else if (name === "heart-filled") {
      await expect(path).toHaveAttribute("fill", "#C72D65");
      await expect(path).toHaveAttribute("stroke", "#FFFFFF");
      await expect(path).toHaveAttribute("stroke-width", "2");
    } else if (name === "back-arrow") {
      if (index === 0) {
        await expect(path).toHaveAttribute("fill", "#F7F7F7");
        await expect(path).not.toHaveAttribute("stroke");
      } else {
        await expect(path).toHaveAttribute("stroke", "#222222");
        await expect(path).toHaveAttribute("stroke-width", "2");
        await expect(path).toHaveAttribute("fill", "none");
      }
    } else if (name === "guest-favourite") {
      await expect(path).toHaveAttribute("fill", index === 0 ? "#FFFFFF" : "url(#grad-guest-favourite-3125)");
    } else if (name === "star") {
      await expect(path).toHaveAttribute("fill", "#222222");
      await expect(path).toHaveAttribute("fill-rule", "evenodd");
    } else if (name === "facebook" || name === "x" || name === "instagram") {
      await expect(path).toHaveAttribute("fill", "#222222");
      await expect(path).not.toHaveAttribute("stroke");
    } else {
      await expect(path).toHaveAttribute("stroke", "currentColor");
      await expect(path).toHaveAttribute("stroke-width", "1.5");
      await expect(path).toHaveAttribute("fill", "none");
    }
  }
  if (name === "guest-favourite") {
    await expect(element.querySelector("linearGradient")).not.toBeNull();
  }
  const win = element.ownerDocument.defaultView!;
  const spacing = parseFloat(win.getComputedStyle(element).getPropertyValue("--spacing"));
  await expect(parseFloat(win.getComputedStyle(element).width)).toBe(spacing * 4);
  await expect(parseFloat(win.getComputedStyle(element).height)).toBe(spacing * 4);
}

/** Booking page revision 23: back-arrow at lg inside the 40px circle link. */
export const BackArrowLg: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="back-arrow" size="lg" tone="inherit" decorative />,
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("ds-icon");
    const win = element.ownerDocument.defaultView!;
    const spacing = parseFloat(win.getComputedStyle(element).getPropertyValue("--spacing"));
    await expect(parseFloat(win.getComputedStyle(element).width)).toBe(spacing * 5);
    await expect(parseFloat(win.getComputedStyle(element).height)).toBe(spacing * 5);
  },
};

/** The six student assets from my-assets/icons, in the revision 3 reviewed combination. */
export const StudentAssets: Story = {  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {studentNames.map((name) => <Icon key={name} name={name} />)}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(studentNames.length);
    for (const [index, name] of studentNames.entries()) {
      await checkStudentIcon(elements[index] as unknown as SVGSVGElement, name);
    }
  },
};

/** Home footer bottom bar revision 25: the privacy-choices badge at its own 26×12 ratio (Icon revision 7). */
export const Choose: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="choose" size="sm" tone="inherit" decorative />,
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement;
    await expect(element).toHaveAttribute("viewBox", "0 0 26 12");
    await expect(element).toHaveAttribute("aria-hidden", "true");
    const paths = element.querySelectorAll("path");
    await expect(paths).toHaveLength(5);
    await expect(paths[0]).toHaveAttribute("fill", "#FFFFFF");
    await expect(paths[1]).toHaveAttribute("fill", "#0066FF");
    await expect(paths[2]).toHaveAttribute("stroke", "#0066FF");
    await expect(paths[3]).toHaveAttribute("stroke", "#FFFFFF");
    await expect(paths[4]).toHaveAttribute("stroke", "#0066FF");
    const win = element.ownerDocument.defaultView!;
    const spacing = parseFloat(win.getComputedStyle(element).getPropertyValue("--spacing"));
    await expect(parseFloat(win.getComputedStyle(element).height)).toBe(spacing * 3);
    await expect(parseFloat(win.getComputedStyle(element).width)).toBe(spacing * 6.5);
  },
};

/** The page heart toggle: only the Icon name swaps between heart and heart-filled inside one IconButton. */
export const HeartToggle: Story = {
  parameters: { controls: { disable: true } },
  render: function HeartToggleRender() {
    const [saved, setSaved] = useState(false);
    return <IconButton label="Save this stay" icon={<Icon name={saved ? "heart-filled" : "heart"} />} onClick={() => setSaved((value) => !value)} />;
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await checkStudentIcon(button.querySelector("svg") as unknown as SVGSVGElement, "heart");
    await userEvent.click(button);
    await checkStudentIcon(button.querySelector("svg") as unknown as SVGSVGElement, "heart-filled");
    await userEvent.click(button);
    await checkStudentIcon(button.querySelector("svg") as unknown as SVGSVGElement, "heart");
    await expect(button).toHaveAccessibleName("Save this stay");
  },
};
