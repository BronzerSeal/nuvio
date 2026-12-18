import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";

const meta = {
  title: "Shared/UI/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="small">Small</SelectItem>
        <SelectItem value="medium">Medium</SelectItem>
        <SelectItem value="large">Large</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("medium");
    return (
      <div className="flex flex-col items-center gap-3">
        <Select value={value} onValueChange={(next) => next && setValue(next)}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="small">Small</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="large">Large</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">Selected: {value}</span>
      </div>
    );
  },
};

export const GroupedItems: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Choose a browser" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Browsers</SelectLabel>
          <SelectItem value="chrome">Chrome</SelectItem>
          <SelectItem value="firefox">Firefox</SelectItem>
          <SelectItem value="safari">Safari</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Other</SelectLabel>
          <SelectItem value="edge">Edge</SelectItem>
          <SelectItem value="opera">Opera</SelectItem>
          <SelectItem value="brave">Brave</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const TriggerSizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Select defaultValue="small">
        <SelectTrigger size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="small">Small trigger</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="default">
        <SelectTrigger size="default">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default trigger</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger>
        <SelectValue placeholder="Unavailable" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="unavailable">Unavailable</SelectItem>
      </SelectContent>
    </Select>
  ),
};
