import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "@shared/ui/input";
import { Label } from "./label";

const meta = {
  title: "Shared/UI/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <input id="terms" type="checkbox" className="size-4 accent-primary" />
      <Label htmlFor="terms">Accept terms</Label>
    </div>
  ),
};

export const FormLabel: Story = {
  render: () => (
    <div className="grid w-[280px] gap-2">
      <Label htmlFor="display-name">Display name</Label>
      <Input id="display-name" placeholder="Enter your name" />
    </div>
  ),
};

export const DisabledControl: Story = {
  render: () => (
    <div className="flex items-center gap-2" data-disabled="true">
      <input
        id="disabled-option"
        type="checkbox"
        disabled
        className="peer size-4"
      />
      <Label htmlFor="disabled-option">Unavailable option</Label>
    </div>
  ),
};
