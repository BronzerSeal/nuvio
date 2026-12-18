import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DiaTextReveal } from "./dia-text-reveal";

const meta = {
  title: "Shared/UI/Dia Text Reveal",
  component: DiaTextReveal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    text: "Build something great",
  },
  argTypes: {
    duration: {
      control: { type: "number", min: 0.1, max: 5, step: 0.1 },
    },
    delay: {
      control: { type: "number", min: 0, max: 5, step: 0.1 },
    },
    repeatDelay: {
      control: { type: "number", min: 0, max: 5, step: 0.1 },
    },
    repeat: {
      control: "boolean",
    },
    startOnView: {
      control: "boolean",
    },
    once: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof DiaTextReveal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "text-4xl font-bold",
  },
};

export const CustomPalette: Story = {
  args: {
    text: "Nuvio",
    colors: ["#2563eb", "#06b6d4", "#22c55e", "#eab308"],
    duration: 1.2,
    className: "text-5xl font-bold",
  },
};

export const RotatingText: Story = {
  args: {
    text: ["Create", "Collaborate", "Ship"],
    repeat: true,
    repeatDelay: 0.8,
    fixedWidth: true,
    duration: 1.1,
    className: "text-4xl font-bold",
  },
};

export const PausedByViewport: Story = {
  args: {
    text: "Visible reveal",
    startOnView: true,
    once: true,
    className: "text-3xl font-semibold",
  },
};

