import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "./separator";

const meta = {
  title: "Shared/UI/Separator",
  component: Separator,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = { render: () => <div className="w-64"><Separator /></div> };

export const Vertical: Story = {
  render: () => (
    <div className="flex h-10 items-center gap-3">
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const InContent: Story = {
  render: () => (
    <div className="w-64 space-y-3 text-sm">
      <p>Profile settings</p>
      <Separator />
      <p>Notification preferences</p>
    </div>
  ),
};
