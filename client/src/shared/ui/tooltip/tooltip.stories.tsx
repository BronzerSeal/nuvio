import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const meta = {
  title: "Shared/UI/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Hover me
        </TooltipTrigger>
        <TooltipContent>Helpful tooltip text</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const Positions: Story = {
  render: () => (
    <TooltipProvider>
      <div className="grid grid-cols-2 gap-10 p-20">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="outline" />}>
              {side}
            </TooltipTrigger>
            <TooltipContent
              side={side}
              align="start"
              sideOffset={10}
              alignOffset={4}
            >
              Tooltip on the {side}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const Delayed: Story = {
  render: () => (
    <TooltipProvider delay={600}>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Hover for a delayed tooltip
        </TooltipTrigger>
        <TooltipContent>
          Press <kbd data-slot="kbd">⌘K</kbd> to open search
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <TooltipProvider>
        <Tooltip open={open} onOpenChange={setOpen}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Controlled tooltip
          </TooltipTrigger>
          <TooltipContent>
            {open ? "Tooltip is open" : "Tooltip is closed"}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
};
