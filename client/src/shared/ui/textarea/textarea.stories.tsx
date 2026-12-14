import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Textarea } from "./textarea";

const meta = {
  title: "Shared/UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { placeholder: "Write a message..." } };
export const Filled: Story = { args: { defaultValue: "This is a filled textarea." } };
export const Disabled: Story = { args: { disabled: true, placeholder: "Disabled" } };
export const ReadOnly: Story = {
  args: {
    readOnly: true,
    defaultValue: "This value can be selected and copied, but not edited.",
  },
};

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
    defaultValue: "Please correct this message.",
  },
};

export const CharacterLimit: Story = {
  render: () => {
    const [value, setValue] = useState("");
    const maxLength = 120;

    return (
      <div className="w-[360px] space-y-2">
        <Textarea
          value={value}
          maxLength={maxLength}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Add a short description..."
        />
        <p className="text-right text-xs text-muted-foreground">
          {value.length}/{maxLength}
        </p>
      </div>
    );
  },
};
