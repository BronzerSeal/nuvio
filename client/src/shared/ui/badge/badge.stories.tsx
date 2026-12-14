import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Check, Info, Zap } from "lucide-react";

import { Badge } from "./badge";

const meta = {
  title: "Shared/UI/Badge/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    children: "Badge",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "info",
        "success",
        "warning",
        "destructive",
        "focus",
        "invert",
        "primary-light",
        "warning-light",
        "success-light",
        "info-light",
        "destructive-light",
        "invert-light",
        "focus-light",
        "primary-outline",
        "warning-outline",
        "blue-outline",
        "success-outline",
        "info-outline",
        "destructive-outline",
        "invert-outline",
        "focus-outline",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "default", "lg", "xl"],
    },
    radius: {
      control: "select",
      options: ["default", "full"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outline: Story = {
  args: {
    variant: "outline",
  },
};

export const StatusVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="destructive">Danger</Badge>
      <Badge variant="info">Information</Badge>
      <Badge variant="focus">Focused</Badge>
      <Badge variant="invert">Inverted</Badge>
    </div>
  ),
};

export const LightVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="primary-light">Primary</Badge>
      <Badge variant="success-light">Success</Badge>
      <Badge variant="warning-light">Warning</Badge>
      <Badge variant="info-light">Info</Badge>
      <Badge variant="destructive-light">Danger</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-2">
      <Badge size="xs">XS</Badge>
      <Badge size="sm">Small</Badge>
      <Badge size="default">Default</Badge>
      <Badge size="lg">Large</Badge>
      <Badge size="xl">Extra large</Badge>
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge radius="default">Default radius</Badge>
      <Badge radius="full">Full radius</Badge>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success-light">
        <Check />
        Ready
      </Badge>
      <Badge variant="info-light">
        <Info />
        Details
      </Badge>
      <Badge variant="primary-light" radius="full">
        <Zap />
        Fast
      </Badge>
    </div>
  ),
};

