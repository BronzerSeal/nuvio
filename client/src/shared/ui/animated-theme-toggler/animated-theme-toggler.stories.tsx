import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { AnimatedThemeToggler } from "./animated-theme-toggler";

const meta = {
  title: "Shared/UI/Animated Theme Toggler",
  component: AnimatedThemeToggler,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    onThemeChange: fn(),
  },
  argTypes: {
    duration: {
      control: { type: "number", min: 100, max: 2000, step: 50 },
    },
    variant: {
      control: "select",
      options: [
        "circle",
        "square",
        "triangle",
        "diamond",
        "hexagon",
        "rectangle",
        "star",
      ],
    },
    fromCenter: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof AnimatedThemeToggler>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    duration: 400,
  },
};

export const FromCenter: Story = {
  args: {
    fromCenter: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {(
        [
          "circle",
          "square",
          "triangle",
          "diamond",
          "hexagon",
          "rectangle",
          "star",
        ] as const
      ).map((variant) => (
        <AnimatedThemeToggler
          key={variant}
          variant={variant}
          className="inline-flex size-10 items-center justify-center rounded-md border bg-background [&>svg]:size-4"
          aria-label={`${variant} theme transition`}
        />
      ))}
    </div>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    return (
      <div className="flex flex-col items-center gap-3">
        <AnimatedThemeToggler
          theme={theme}
          onThemeChange={setTheme}
          variant="circle"
          className="inline-flex size-10 items-center justify-center rounded-md border bg-background [&>svg]:size-4"
        />
        <span className="text-sm text-muted-foreground">
          Current theme: {theme}
        </span>
      </div>
    );
  },
};

