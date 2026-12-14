import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Star } from "lucide-react";
import { useState } from "react";

import { AnimatedBadge } from "./animated-badge";

const meta = {
  title: "Shared/UI/Badge/Animated Badge",
  component: AnimatedBadge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    status: "neutral",
    size: "md",
    children: "Neutral",
  },
  argTypes: {
    status: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "danger", "loading"],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
    showIcon: {
      control: "boolean",
    },
    pulse: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof AnimatedBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Statuses: Story = {
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <AnimatedBadge status="neutral">Neutral</AnimatedBadge>
      <AnimatedBadge status="info">Information</AnimatedBadge>
      <AnimatedBadge status="success">Success</AnimatedBadge>
      <AnimatedBadge status="warning">Warning</AnimatedBadge>
      <AnimatedBadge status="danger">Danger</AnimatedBadge>
      <AnimatedBadge status="loading">Loading</AnimatedBadge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <AnimatedBadge status="success" size="sm">
        Small
      </AnimatedBadge>
      <AnimatedBadge status="success" size="md">
        Medium
      </AnimatedBadge>
    </div>
  ),
};

export const WithoutIcon: Story = {
  args: {
    status: "info",
    showIcon: false,
    children: "Text only",
  },
};

export const CustomIcon: Story = {
  render: () => (
    <AnimatedBadge status="warning" icon={<Star />}>
      Featured
    </AnimatedBadge>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [index, setIndex] = useState(0);
    const states = [
      { status: "neutral" as const, label: "Idle" },
      { status: "loading" as const, label: "Processing" },
      { status: "success" as const, label: "Completed" },
      { status: "warning" as const, label: "Needs review" },
      { status: "danger" as const, label: "Failed" },
    ];
    const state = states[index];

    return (
      <div className="flex flex-col items-center gap-3">
        <AnimatedBadge status={state.status} contentKey={state.label}>
          {state.label}
        </AnimatedBadge>
        <button
          type="button"
          className="rounded-md border px-3 py-1.5 text-sm"
          onClick={() => setIndex((current) => (current + 1) % states.length)}
        >
          Next status
        </button>
      </div>
    );
  },
};
