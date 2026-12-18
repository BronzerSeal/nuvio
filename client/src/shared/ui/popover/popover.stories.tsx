import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

const meta = {
  title: "Shared/UI/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Edit details</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the size for this element.</PopoverDescription>
        </PopoverHeader>
        <Input defaultValue="100%" aria-label="Width" />
      </PopoverContent>
    </Popover>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>
          {open ? "Close popover" : "Open popover"}
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Controlled popover</PopoverTitle>
            <PopoverDescription>
              Visibility is managed by the parent.
            </PopoverDescription>
          </PopoverHeader>
          <Button size="sm" onClick={() => setOpen(false)}>
            Done
          </Button>
        </PopoverContent>
      </Popover>
    );
  },
};

export const Positions: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-10 p-20">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button variant="outline" />}>
            {side}
          </PopoverTrigger>
          <PopoverContent
            side={side}
            align="start"
            sideOffset={12}
            alignOffset={8}
            className="w-48"
          >
            Popover positioned on the {side}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
};
