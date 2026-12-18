import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FrameButton } from "./frame-button";

const meta = {
  title: "Shared/UI/Buttons/Frame-button",
  component: FrameButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "secondary", undefined],
    },
    glow: {
      control: "boolean",
    },
    size: {
      control: "number",
    },
    offset: {
      control: "number",
    },
    hoverOffset: {
      control: "number",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof FrameButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};

export const HugeOffset: Story = {
  args: {
    offset: 30,
    children: "Offset",
  },
};

export const HugeHoverOffset: Story = {
  args: {
    hoverOffset: 30,
    children: "Hover Offset",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled",
  },
};
