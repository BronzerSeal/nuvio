import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { MagicCard } from "./magic-card";

const meta = {
  title: "Shared/UI/Magic Card",
  component: MagicCard,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof MagicCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gradient: Story = {
  render: () => (
    <MagicCard
      className="w-[320px] rounded-xl"
      gradientFrom="#7c3aed"
      gradientTo="#ec4899"
    >
      <div className="p-6">
        <h3 className="font-semibold">Gradient spotlight</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Move the pointer across the card.
        </p>
      </div>
    </MagicCard>
  ),
};

export const Orb: Story = {
  render: () => (
    <MagicCard
      mode="orb"
      className="w-[320px] rounded-xl"
      glowFrom="#38bdf8"
      glowTo="#8b5cf6"
    >
      <div className="p-6">
        <h3 className="font-semibold">Orb glow</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Move the pointer to reveal the glow.
        </p>
      </div>
    </MagicCard>
  ),
};

export const GradientSettings: Story = {
  render: () => (
    <MagicCard
      mode="gradient"
      className="w-[360px] rounded-xl"
      gradientSize={280}
      gradientFrom="#06b6d4"
      gradientTo="#8b5cf6"
      gradientColor="#155e75"
      gradientOpacity={0.55}
    >
      <div className="p-6">
        <h3 className="font-semibold">Custom gradient</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Larger, lower-opacity spotlight with a custom border palette.
        </p>
      </div>
    </MagicCard>
  ),
};

export const OrbSettings: Story = {
  render: () => (
    <MagicCard
      mode="orb"
      className="w-[360px] rounded-xl"
      glowFrom="#f97316"
      glowTo="#db2777"
      glowAngle={135}
      glowSize={320}
      glowBlur={36}
      glowOpacity={0.65}
    >
      <div className="p-6">
        <h3 className="font-semibold">Custom orb</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          The orb gradient, angle, scale, blur and opacity can be customized.
        </p>
      </div>
    </MagicCard>
  ),
};
