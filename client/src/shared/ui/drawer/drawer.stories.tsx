import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "@shared/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

type DrawerDirection = "bottom" | "top" | "left" | "right";

function DrawerExample({
  direction,
  title,
}: {
  direction: DrawerDirection;
  title: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} direction={direction}>
      <DrawerTrigger asChild>
        <Button variant="outline">Open {direction} drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>
            This drawer enters from the {direction}.
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 text-sm">
          Use this layout for {direction === "left" || direction === "right" ? "side panels and navigation" : "short actions and contextual content"}.
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

const meta = {
  title: "Shared/UI/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    direction: {
      control: "select",
      options: ["bottom", "top", "left", "right"],
    },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bottom: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button>Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Edit profile</DrawerTitle>
            <DrawerDescription>Update your account information.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button>Save</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  },
};

export const RightSidePanel: Story = {
  render: () => <DrawerExample direction="right" title="Members" />,
};

export const LeftSidePanel: Story = {
  render: () => <DrawerExample direction="left" title="Navigation" />,
};

export const Top: Story = {
  render: () => <DrawerExample direction="top" title="Notifications" />,
};

export const SnapPoints: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [activeSnapPoint, setActiveSnapPoint] = useState<number | string | null>(0.35);

    return (
      <Drawer
        open={open}
        onOpenChange={setOpen}
        snapPoints={[0.35, 0.7, 1]}
        activeSnapPoint={activeSnapPoint}
        setActiveSnapPoint={setActiveSnapPoint}
      >
        <DrawerTrigger asChild>
          <Button variant="outline">Open snap-point drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Expandable drawer</DrawerTitle>
            <DrawerDescription>
              Drag the handle to expand between snap points.
            </DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pb-6 text-sm text-muted-foreground">
            Current snap point: {String(activeSnapPoint)}
          </div>
        </DrawerContent>
      </Drawer>
    );
  },
};

