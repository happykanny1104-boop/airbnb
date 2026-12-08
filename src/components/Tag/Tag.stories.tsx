/* @ds-generated 883393408e1a5ccd — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tag (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Tag } from "./Tag";

const meta = {
  title: "Components/Tag",
  component: Tag,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { children: "semantic", tone: "neutral", size: "md", dismissible: false },
  argTypes: {
    tone: { control: "select", options: ["neutral", "info", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    dismissible: { control: "boolean" },
    icon: { control: false },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {
  args: { tone: "neutral" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tag")).toBeInTheDocument();
  },
};

export const Info: Story = {
  args: { tone: "info" },
};

export const Success: Story = {
  args: { tone: "success" },
};

export const Warning: Story = {
  args: { tone: "warning" },
};

export const Danger: Story = {
  args: { tone: "danger" },
};

export const Dismissible: Story = { args: { dismissible: true } };

/** Every Figma variant side by side, to compare with Figma — Tone × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["neutral","info","success","warning","danger"] as const).map((tone) => (
        <div key={tone} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["sm","md"] as const).map((size) => (
            <Tag key={size} {...args} tone={tone} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */

/** revision 1: Home2.png의 선택 칩 look. 시각 전용이며 버튼 의미가 없다. */
export const Selected: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <Tag tone="neutral" selected>Hotels</Tag>
      <Tag tone="neutral">Motel</Tag>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [chosen, plain] = canvas.getAllByTestId("ds-tag");
    const doc = chosen!.ownerDocument;
    const win = doc.defaultView!;
    const probe = doc.createElement("span");
    probe.style.backgroundColor = "var(--color-surface-inverse)";
    probe.style.color = "var(--color-text-inverse)";
    chosen!.parentElement!.append(probe);
    try {
      const actual = win.getComputedStyle(chosen!);
      const expected = win.getComputedStyle(probe);
      await expect(actual.backgroundColor).toBe(expected.backgroundColor);
      await expect(actual.color).toBe(expected.color);
    } finally { probe.remove(); }
    await expect(win.getComputedStyle(plain!).backgroundColor).not.toBe(win.getComputedStyle(chosen!).backgroundColor);
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
