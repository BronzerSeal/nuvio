import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

type SheetSide = "top" | "right" | "bottom" | "left";

function SheetExample({
  side,
  showCloseButton = true,
}: {
  side: SheetSide;
  showCloseButton?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" />}>
        Open {side} sheet
      </SheetTrigger>
      <SheetContent side={side} showCloseButton={showCloseButton}>
        <SheetHeader>
          <SheetTitle>{side} sheet</SheetTitle>
          <SheetDescription>
            This sheet opens from the {side} side of the viewport.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 text-sm">
          Sheets work well for navigation, settings, and contextual actions.
        </div>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

const meta = {
  title: "Shared/UI/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Right: Story = {
  render: () => <SheetExample side="right" />,
};

export const Left: Story = {
  render: () => <SheetExample side="left" />,
};

export const Top: Story = {
  render: () => <SheetExample side="top" />,
};

export const Bottom: Story = {
  render: () => <SheetExample side="bottom" />,
};

export const WithoutBuiltInCloseButton: Story = {
  render: () => <SheetExample side="right" showCloseButton={false} />,
};
