import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Slider } from "./glass-slider";

const meta = {
  title: "Shared/UI/Slider/Glass Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    label: "Brightness",
    className: "gap-3",
    defaultValue: 72,
    colorA: "#5B8FF9",
    colorB: "#A78BFA",
    delay: 0,
  },
  argTypes: {
    defaultValue: { control: { type: "range", min: 0, max: 100, step: 1 } },
    className: { control: "text" },
    delay: { control: { type: "number", min: 0, max: 2, step: 0.1 } },
    colorA: { control: "color" },
    colorB: { control: "color" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[360px] rounded-xl bg-neutral-950 p-6">
      <Slider {...args} />
    </div>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState(55);

    return (
      <div className="w-[360px] rounded-xl bg-neutral-950 p-6">
        <Slider
          label="Controlled value"
          value={value}
          onValueChange={setValue}
          colorA="#06D6A0"
          colorB="#5B8FF9"
          delay={0}
        />
      </div>
    );
  },
};

export const WithoutLabel: Story = {
  render: () => (
    <div className="w-[360px] rounded-xl bg-neutral-950 p-6">
      <Slider
        defaultValue={32}
        colorA="#FF6BF5"
        colorB="#FF6680"
        delay={0}
      />
    </div>
  ),
};
