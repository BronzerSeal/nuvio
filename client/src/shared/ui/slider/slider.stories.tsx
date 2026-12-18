import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Slider } from "./slider";

const meta = {
  title: "Shared/UI/Slider",
  component: Slider,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Slider defaultValue={40} className="w-[280px]" />,
};

export const Range: Story = {
  render: () => <Slider defaultValue={[20, 80]} className="w-[280px]" />,
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState(50);
    return (
      <div className="w-[280px] space-y-3">
        <Slider
          value={value}
          onValueChange={(next) =>
            setValue(Array.isArray(next) ? next[0] : next)
          }
        />
        <p className="text-center text-sm text-muted-foreground">{value}%</p>
      </div>
    );
  },
};

export const CustomRange: Story = {
  render: () => (
    <div className="w-[280px] space-y-2">
      <Slider defaultValue={25} min={10} max={50} />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>10</span>
        <span>50</span>
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="h-[220px]">
      <Slider orientation="vertical" defaultValue={65} />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[280px]">
      <Slider disabled defaultValue={40} />
    </div>
  ),
};
