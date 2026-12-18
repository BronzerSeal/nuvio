import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Main } from "./main";

const meta = {
  title: "Shared/UI/Main",
  component: Main,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    fixed: false,
    fluid: false,
  },
  argTypes: {
    fixed: { control: "boolean" },
    fluid: { control: "boolean" },
  },
} satisfies Meta<typeof Main>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Main {...args}>
      <div className="rounded-md border p-6">Page content</div>
    </Main>
  ),
};

export const FixedLayout: Story = {
  args: { fixed: true },
  render: (args) => (
    <div className="h-[360px] border">
      <Main {...args} className="h-full">
        <div className="flex-1 rounded-md border p-6">Fixed page content</div>
      </Main>
    </div>
  ),
};

export const FluidLayout: Story = {
  args: { fluid: true },
  render: (args) => (
    <Main {...args} className="w-full border">
      <div className="rounded-md border p-6">Fluid page content</div>
    </Main>
  ),
};
