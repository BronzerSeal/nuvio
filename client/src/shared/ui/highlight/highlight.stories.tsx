import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Highlight, HighlightItem } from "./highlight";

const meta = {
  title: "Shared/UI/Highlight",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Highlight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Highlight defaultValue="overview" hover className="rounded-md bg-primary/15">
      {["overview", "activity", "settings"].map((value) => (
        <HighlightItem key={value} value={value}>
          <button type="button" className="relative z-10 rounded-md px-4 py-2 text-sm capitalize">
            {value}
          </button>
        </HighlightItem>
      ))}
    </Highlight>
  ),
};

export const ClickToHighlight: Story = {
  render: () => (
    <Highlight
      defaultValue="overview"
      hover={false}
      click
      className="rounded-md bg-primary/15"
    >
      {["overview", "activity", "settings"].map((value) => (
        <HighlightItem key={value} value={value}>
          <button type="button" className="relative z-10 rounded-md px-4 py-2 text-sm capitalize">
            {value}
          </button>
        </HighlightItem>
      ))}
    </Highlight>
  ),
};

export const ControlledSelection: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>("overview");

    return (
      <div className="space-y-3">
        <Highlight
          value={value}
          onValueChange={setValue}
          hover={false}
          click
          className="rounded-md bg-primary/15"
        >
          {["overview", "activity", "settings"].map((item) => (
            <HighlightItem key={item} value={item}>
              <button type="button" className="relative z-10 rounded-md px-4 py-2 text-sm capitalize">
                {item}
              </button>
            </HighlightItem>
          ))}
        </Highlight>
        <p className="text-sm text-muted-foreground">Selected: {value ?? "none"}</p>
      </div>
    );
  },
};

export const ParentMode: Story = {
  render: () => (
    <Highlight
      mode="parent"
      defaultValue="overview"
      hover
      controlledItems
      className="rounded-md bg-primary/15"
      containerClassName="flex gap-1 rounded-lg bg-muted p-1"
    >
      {["overview", "activity", "settings"].map((value) => (
        <HighlightItem
          key={value}
          value={value}
          activeClassName="bg-primary/15"
        >
          <button type="button" className="relative z-10 rounded-md px-4 py-2 text-sm capitalize">
            {value}
          </button>
        </HighlightItem>
      ))}
    </Highlight>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Highlight defaultValue="overview" hover enabled={false}>
      {["overview", "activity", "settings"].map((value) => (
        <HighlightItem key={value} value={value}>
          <button type="button" className="rounded-md px-4 py-2 text-sm capitalize">
            {value}
          </button>
        </HighlightItem>
      ))}
    </Highlight>
  ),
};
