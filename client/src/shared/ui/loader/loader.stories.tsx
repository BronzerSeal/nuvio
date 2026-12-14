import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { LoaderFive, LoaderFour, LoaderOne, LoaderThree, LoaderTwo } from "./loader";

const meta = {
  title: "Shared/UI/Loader",
  component: LoaderOne,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof LoaderOne>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllLoaders: Story = {
  render: () => (
    <div className="grid min-h-40 grid-cols-2 place-items-center gap-8">
      <LoaderOne />
      <LoaderTwo />
      <LoaderThree />
      <LoaderFour text="Loading" />
      <LoaderFive text="Processing" />
    </div>
  ),
};
