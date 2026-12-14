import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import ErrorMsg from "./error-msg";

const meta = {
  title: "Shared/UI/Error Message",
  component: ErrorMsg,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof ErrorMsg>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { error: "Something went wrong." } };
export const Hidden: Story = { args: { error: undefined } };

export const LongMessage: Story = {
  args: {
    error:
      "We could not save your changes because the connection was interrupted. Please try again.",
    className: "max-w-sm",
  },
};

export const CustomClassName: Story = {
  args: {
    error: "This error is emphasized.",
    className: "font-semibold underline",
  },
};
