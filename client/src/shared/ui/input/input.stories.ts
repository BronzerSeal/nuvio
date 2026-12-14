import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Input } from "./input";

const meta = {
  title: "Shared/UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    onBlur: fn(),
    onFocus: fn(),
    onChange: fn(),
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  args: {
    placeholder: "Enter your name",
  },
};

export const Filled: Story = {
  args: {
    placeholder: "Enter your name",
    defaultValue: "John Doe",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    defaultValue: "john@example.com",
    readOnly: true,
  },
};

export const Invalid: Story = {
  args: {
    placeholder: "Enter your email",
    "aria-invalid": true,
    defaultValue: "invalid-email",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password",
  },
};
