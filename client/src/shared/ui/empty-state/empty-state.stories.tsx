import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import EmptyState from "./empty-state";

const meta = {
  title: "Shared/UI/Empty State",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  argTypes: {
    text: { control: "text" },
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { text: "No items found" },
};

export const LongMessage: Story = {
  args: {
    text: "There are no items here yet. Try changing your filters or add a new item to get started.",
  },
};
