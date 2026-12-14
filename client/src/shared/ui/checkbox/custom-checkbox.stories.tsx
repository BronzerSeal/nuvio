import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { CustomCheckbox } from ".";

const meta = {
  title: "Shared/UI/Checkbox/Custom Checkbox",
  component: CustomCheckbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    checked: false,
    onCheckedChange: fn(),
  },
  argTypes: {
    checked: {
      control: "boolean",
    },
    indeterminate: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof CustomCheckbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Accept terms",
  },
};

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <CustomCheckbox
        checked={checked}
        onCheckedChange={setChecked}
        label="Enable notifications"
      />
    );
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    label: "Subscribed",
  },
};

export const Indeterminate: Story = {
  args: {
    checked: false,
    indeterminate: true,
    label: "Select some items",
  },
};

export const Disabled: Story = {
  args: {
    checked: true,
    disabled: true,
    label: "Disabled option",
  },
};

