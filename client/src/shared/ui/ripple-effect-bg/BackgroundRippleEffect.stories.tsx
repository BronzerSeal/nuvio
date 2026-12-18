import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { BackgroundRippleEffect } from "./BackgroundRippleEffect";

const meta = {
  title: "Shared/UI/Backgrounds/Ripple Effect",
  component: BackgroundRippleEffect,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BackgroundRippleEffect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="relative h-[420px] overflow-hidden bg-background">
      <BackgroundRippleEffect />
      <div className="relative z-10 flex h-full items-center justify-center text-2xl font-bold">Ripple effect</div>
    </div>
  ),
};

export const Subtle: Story = {
  render: () => (
    <div className="relative h-[420px] overflow-hidden bg-background">
      <BackgroundRippleEffect className="opacity-50" />
      <div className="relative z-10 flex h-full items-center justify-center text-2xl font-bold">
        Subtle ripple overlay
      </div>
    </div>
  ),
};
