import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { motion } from "motion/react";

import { Slot } from "./slot";

const meta = {
  title: "Shared/UI/Slot",
  component: Slot,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Slot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MotionButton: Story = {
  render: () => (
    <Slot whileHover={{ scale: 1.05 }}>
      <button type="button" className="rounded-md border px-4 py-2 text-sm">
        Motion slot
      </button>
    </Slot>
  ),
};

export const MergeProps: Story = {
  render: () => (
    <Slot
      className="rounded-md bg-primary px-5 py-3 text-primary-foreground"
      style={{ transformOrigin: "center" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      <button type="button" className="font-medium">
        Slot and child props are merged
      </button>
    </Slot>
  ),
};

export const ExistingMotionElement: Story = {
  render: () => (
    <Slot whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }}>
      <motion.button
        type="button"
        className="rounded-md border px-4 py-2 text-sm"
        initial={{ opacity: 0.8 }}
        animate={{ opacity: 1 }}
      >
        Motion child
      </motion.button>
    </Slot>
  ),
};
