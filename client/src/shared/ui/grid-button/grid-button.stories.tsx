import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import GridButton from "./grid-button";

const meta = {
  title: "Shared/UI/Buttons/Grid Button",
  component: GridButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof GridButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Grid action" } };
