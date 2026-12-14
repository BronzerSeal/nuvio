import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { toast } from "sonner";

import { Button } from "@shared/ui/button";
import { Toaster } from "./sonner";

const meta = {
  title: "Shared/UI/Toaster",
  component: Toaster,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <>
      <Toaster />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Default notification")}>Default</Button>
        <Button variant="outline" onClick={() => toast.success("Saved successfully")}>Success</Button>
        <Button variant="outline" onClick={() => toast.info("New update available")}>Info</Button>
        <Button variant="outline" onClick={() => toast.warning("Check your settings")}>Warning</Button>
        <Button variant="destructive" onClick={() => toast.error("Operation failed")}>Error</Button>
      </div>
    </>
  ),
};
