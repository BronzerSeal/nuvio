import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { LiquidButton } from "./liquid";

const meta = {
  title: "Shared/UI/Buttons/Liquid Button",
  component: LiquidButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    variant: { control: "select", options: ["default", "destructive", "secondary", "ghost"] },
    size: { control: "select", options: ["default", "sm", "lg", "icon", "icon-sm", "icon-lg"] },
  },
} satisfies Meta<typeof LiquidButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Liquid button" } };
export const Destructive: Story = { args: { children: "Delete", variant: "destructive" } };
export const Secondary: Story = { args: { children: "Secondary", variant: "secondary" } };
