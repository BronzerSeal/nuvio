import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Checkbox, CheckboxIndicator } from "./checkbox";

const meta = {
  title: "Shared/UI/Checkbox/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    checked: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <Checkbox
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
        className="size-5 rounded border border-input bg-background data-[state=checked]:border-primary data-[state=checked]:bg-primary"
      >
        <CheckboxIndicator className="size-4" />
      </Checkbox>
    );
  },
};

export const Checked: Story = {
  render: () => (
    <Checkbox
      defaultChecked
      className="size-5 rounded border border-input bg-background data-[state=checked]:border-primary data-[state=checked]:bg-primary"
    >
      <CheckboxIndicator className="size-4" />
    </Checkbox>
  ),
};

export const Indeterminate: Story = {
  render: () => (
    <Checkbox
      checked="indeterminate"
      className="size-5 rounded border border-input bg-background data-[state=checked]:border-primary data-[state=checked]:bg-primary"
    >
      <CheckboxIndicator className="size-4" />
    </Checkbox>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-3">
      <Checkbox
        disabled
        className="size-5 rounded border border-input bg-background"
      >
        <CheckboxIndicator className="size-4" />
      </Checkbox>
      <Checkbox
        disabled
        defaultChecked
        className="size-5 rounded border border-input bg-background"
      >
        <CheckboxIndicator className="size-4" />
      </Checkbox>
    </div>
  ),
};

