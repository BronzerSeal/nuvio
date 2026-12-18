import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeProvider } from "next-themes";

import ParticleConstellation from "./particle-constellation";

const meta = {
  title: "Shared/UI/Backgrounds/Particle Constellation",
  component: ParticleConstellation,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ParticleConstellation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ParticleConstellation className="h-[420px]" />,
};
