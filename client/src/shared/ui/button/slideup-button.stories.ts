import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SlideUpButton } from "./slideup-button";

const meta = {
  title: "Shared/UI/Buttons/Slideup-button",
  component: SlideUpButton,
  tags: ["autodocs"],
  argTypes: {
    textDuration: {
      control: { type: "number", min: 0, step: 0.05 },
    },
    cloneDuration: {
      control: { type: "number", min: 0, step: 0.05 },
    },
    cloneDelay: {
      control: { type: "number", min: 0, step: 0.05 },
    },
    buttonScale: {
      control: { type: "number", min: 0.5, max: 1, step: 0.01 },
    },
    buttonOpacity: {
      control: { type: "number", min: 0, max: 1, step: 0.05 },
    },
  },
} satisfies Meta<typeof SlideUpButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const LongDuration: Story = {
  args: {
    textDuration: 0.5,
    cloneDuration: 0.7,
    children: "Button",
  },
};

export const ShortCloneDuration: Story = {
  args: {
    cloneDuration: 0.3,
    children: "Button",
  },
};

export const CloneDelay: Story = {
  args: {
    cloneDelay: 0.3,
    children: "Button",
  },
};

export const NoCloneDelay: Story = {
  args: {
    cloneDelay: 0,
    children: "Button",
  },
};

export const SmallScale: Story = {
  args: {
    buttonScale: 0.9,
    children: "Button",
  },
};

export const LowOpacity: Story = {
  args: {
    buttonOpacity: 0.3,
    children: "Button",
  },
};

export const FastAnimation: Story = {
  args: {
    textDuration: 0.1,
    cloneDuration: 0.1,
    cloneDelay: 0,
    children: "Button",
  },
};

export const CustomStyle: Story = {
  args: {
    className: "bg-blue-600 text-white",
    children: "Custom Button",
  },
};
