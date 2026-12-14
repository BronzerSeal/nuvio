import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { useState } from "react";

import { MultiSelect } from "./multi-select";

const meta = {
  title: "Shared/UI/Multi Select",
  component: MultiSelect,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    className: "w-[320px]",
    placeholder: "Select teams",
    items: [
      { id: "design", label: "Design" },
      { id: "development", label: "Development" },
      { id: "marketing", label: "Marketing" },
    ],
    value: [],
    onValueChange: fn(),
  },
  argTypes: {
    onValueChange: { control: false },
  },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState(["design", "development"]);
    return (
      <MultiSelect
        className="w-[320px]"
        placeholder="Select teams"
        items={[
          { id: "design", label: "Design" },
          { id: "development", label: "Development" },
          { id: "marketing", label: "Marketing" },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const NoSelection: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>([]);

    return (
      <MultiSelect
        className="w-[320px]"
        placeholder="Choose a team"
        items={[
          { id: "design", label: "Design" },
          { id: "development", label: "Development" },
          { id: "marketing", label: "Marketing" },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const TitleBasedItems: Story = {
  render: () => {
    const [value, setValue] = useState(["product"]);

    return (
      <MultiSelect
        className="w-[320px]"
        placeholder="Choose a category"
        items={[
          { id: "product", title: "Product" },
          { id: "engineering", title: "Engineering" },
          { id: "support", title: "Customer support" },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const ManySelectedItems: Story = {
  render: () => {
    const [value, setValue] = useState(["design", "development", "marketing"]);

    return (
      <MultiSelect
        className="w-[360px]"
        placeholder="Add another team"
        items={[
          { id: "design", label: "Design" },
          { id: "development", label: "Development" },
          { id: "marketing", label: "Marketing" },
          { id: "sales", label: "Sales" },
          { id: "support", label: "Support" },
          { id: "research", label: "Research" },
        ]}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const EmptyOptions: Story = {
  render: () => (
    <MultiSelect
      className="w-[320px]"
      placeholder="No options available"
      items={[]}
      value={[]}
      onValueChange={() => {}}
    />
  ),
};
