import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Tabs, TabsList, TabsTrigger, TabsContents, TabsContent } from "./tabs";

const meta = {
  title: "Shared/UI/Tabs/Tab",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList className="relative flex gap-2 border-b">
        <TabsTrigger value="overview" className="px-4 py-2">
          Overview
        </TabsTrigger>
        <TabsTrigger value="activity" className="px-4 py-2">
          Activity
        </TabsTrigger>
        <TabsTrigger value="settings" className="px-4 py-2">
          Settings
        </TabsTrigger>
      </TabsList>

      <TabsContents className="mt-4">
        <TabsContent value="overview" className="p-4">
          Overview content
        </TabsContent>
        <TabsContent value="activity" className="p-4">
          Activity content
        </TabsContent>
        <TabsContent value="settings" className="p-4">
          Settings content
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

export const DefaultValue: Story = {
  render: () => (
    <Tabs defaultValue="activity" className="w-full max-w-md">
      <TabsList className="flex gap-4 border-b">
        <TabsTrigger value="overview" className="px-4 py-2">
          Overview
        </TabsTrigger>
        <TabsTrigger value="activity" className="px-4 py-2">
          Activity
        </TabsTrigger>
        <TabsTrigger value="settings" className="px-4 py-2">
          Settings
        </TabsTrigger>
      </TabsList>

      <TabsContents className="mt-4">
        <TabsContent value="overview" className="p-4">
          Overview content
        </TabsContent>
        <TabsContent value="activity" className="p-4">
          Activity content
        </TabsContent>
        <TabsContent value="settings" className="p-4">
          Settings content
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

export const Controlled: Story = {
  render: () => {
    const ControlledTabs = () => {
      const [value, setValue] = useState("overview");

      return (
        <div className="w-full max-w-md space-y-4">
          <p className="text-sm text-muted-foreground">Active tab: {value}</p>

          <Tabs value={value} onValueChange={setValue}>
            <TabsList className="flex gap-4 border-b">
              <TabsTrigger value="overview" className="px-4 py-2">
                Overview
              </TabsTrigger>
              <TabsTrigger value="activity" className="px-4 py-2">
                Activity
              </TabsTrigger>
              <TabsTrigger value="settings" className="px-4 py-2">
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContents className="mt-4">
              <TabsContent value="overview" className="p-4">
                Overview content
              </TabsContent>
              <TabsContent value="activity" className="p-4">
                Activity content
              </TabsContent>
              <TabsContent value="settings" className="p-4">
                Settings content
              </TabsContent>
            </TabsContents>
          </Tabs>
        </div>
      );
    };

    return <ControlledTabs />;
  },
};

export const DifferentContentHeights: Story = {
  render: () => (
    <Tabs defaultValue="short" className="w-full max-w-md">
      <TabsList className="flex gap-4 border-b">
        <TabsTrigger value="short" className="px-4 py-2">
          Short
        </TabsTrigger>
        <TabsTrigger value="medium" className="px-4 py-2">
          Medium
        </TabsTrigger>
        <TabsTrigger value="long" className="px-4 py-2">
          Long
        </TabsTrigger>
      </TabsList>

      <TabsContents className="mt-4">
        <TabsContent value="short" className="p-4">
          <p>Short content.</p>
        </TabsContent>

        <TabsContent value="medium" className="space-y-3 p-4">
          <p>Medium content.</p>
          <p>Second paragraph.</p>
          <p>Third paragraph.</p>
        </TabsContent>

        <TabsContent value="long" className="space-y-3 p-4">
          {Array.from({ length: 8 }, (_, index) => (
            <p key={index}>
              Paragraph {index + 1}: This content is used to test the dynamic
              height animation.
            </p>
          ))}
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

export const CustomTransition: Story = {
  render: () => (
    <Tabs defaultValue="first" className="w-full max-w-md">
      <TabsList className="flex gap-4 border-b">
        <TabsTrigger value="first" className="px-4 py-2">
          First
        </TabsTrigger>
        <TabsTrigger value="second" className="px-4 py-2">
          Second
        </TabsTrigger>
      </TabsList>

      <TabsContents
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="mt-4"
      >
        <TabsContent value="first" className="p-4">
          First content
        </TabsContent>
        <TabsContent value="second" className="p-4">
          Second content
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};
