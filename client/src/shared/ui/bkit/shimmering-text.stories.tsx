import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ShimmeringText } from "./shimmering-text";

const meta = {
  title: "Shared/UI/Shimmering Text",
  component: ShimmeringText,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    text: "Loading...",
  },
  argTypes: {
    duration: {
      control: { type: "number", min: 0.1, max: 5, step: 0.1 },
    },
    paused: {
      control: "boolean",
    },
    isStopped: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof ShimmeringText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    duration: 1,
  },
};

export const Fast: Story = {
  args: {
    text: "Fetching data",
    duration: 0.35,
  },
};

export const Slow: Story = {
  args: {
    text: "Preparing your workspace",
    duration: 2.5,
  },
};

export const Paused: Story = {
  args: {
    text: "Paused shimmer",
    paused: true,
  },
};
