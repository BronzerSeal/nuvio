import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { StarsBackground } from "./stars";

const meta = {
  title: "Shared/UI/Backgrounds/Stars",
  component: StarsBackground,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  argTypes: {
    factor: { control: { type: "number", min: 0, max: 0.2, step: 0.01 } },
    speed: { control: { type: "number", min: 10, max: 120, step: 5 } },
    starColor: { control: "color" },
    pointerEvents: { control: "boolean" },
    transition: { control: "object" },
  },
} satisfies Meta<typeof StarsBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "h-[420px]",
    factor: 0.05,
    speed: 50,
    starColor: "#ffffff",
    pointerEvents: true,
  },
  render: (args) => (
    <StarsBackground {...args}>
      <div className="relative z-10 flex h-full items-center justify-center text-2xl font-bold text-white">
        Stars background
      </div>
    </StarsBackground>
  ),
};

export const CustomSettings: Story = {
  render: () => (
    <StarsBackground
      className="h-[420px]"
      factor={0.12}
      speed={30}
      starColor="#fbbf24"
      transition={{ stiffness: 80, damping: 16 }}
    >
      <div className="relative z-10 flex h-full items-center justify-center text-2xl font-bold text-white">
        Warm, faster stars
      </div>
    </StarsBackground>
  ),
};

export const PointerEventsDisabled: Story = {
  render: () => (
    <StarsBackground
      className="h-[420px]"
      pointerEvents={false}
      starColor="#93c5fd"
    >
      <button
        type="button"
        className="relative z-10 m-6 rounded-md border border-white/30 px-4 py-2 text-white"
      >
        Background does not block this button
      </button>
    </StarsBackground>
  ),
};
