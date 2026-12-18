import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "./combobox";

const frameworks = [
  "Next.js",
  "Remix",
  "Astro",
  "SvelteKit",
  "Nuxt",
];

const meta = {
  title: "Shared/UI/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Combobox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Combobox items={frameworks}>
      <ComboboxInput
        placeholder="Select a framework"
        showClear
        className="w-[260px]"
      />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>("Next.js");

    return (
      <div className="flex flex-col items-center gap-3">
        <Combobox
          items={frameworks}
          value={value}
          onValueChange={(next) => setValue(next)}
        >
          <ComboboxInput
            placeholder="Select a framework"
            showClear
            className="w-[260px]"
          />
          <ComboboxContent>
            <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <div className="text-sm text-muted-foreground">
          Selected: <ComboboxValue>{(item: string) => item}</ComboboxValue>
        </div>
      </div>
    );
  },
};

