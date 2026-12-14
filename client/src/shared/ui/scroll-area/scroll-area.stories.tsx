import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ScrollArea } from "./scroll-area";

const meta = {
  title: "Shared/UI/Scroll Area",
  component: ScrollArea,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-[180px] w-[280px] rounded-md border p-3">
      {Array.from({ length: 20 }, (_, index) => (
        <p key={index} className="py-1 text-sm">
          Item {index + 1}
        </p>
      ))}
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea
      orientation="horizontal"
      className="h-24 w-[320px] rounded-md border p-3"
    >
      <div className="flex h-full w-max items-center gap-3">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="flex h-14 w-32 items-center justify-center rounded-md bg-muted text-sm"
          >
            Card {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};
