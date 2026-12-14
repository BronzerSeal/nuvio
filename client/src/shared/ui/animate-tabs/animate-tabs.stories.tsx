import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContents,
  TabsContent,
} from "./index";

const meta = {
  title: "Shared/UI/Tabs/AnimateTab",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj;

const items = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "settings", label: "Settings" },
];

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-[400px]">
      <TabsList>
        {items.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContents>
        <TabsContent value="overview">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">Overview</h3>
            <p className="text-sm text-muted-foreground">
              General information about your project.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="activity">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">Activity</h3>
            <p className="text-sm text-muted-foreground">
              Recent project activity.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">Settings</h3>
            <p className="text-sm text-muted-foreground">
              Configure your project.
            </p>
          </div>
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

export const DefaultValue: Story = {
  render: () => (
    <Tabs defaultValue="activity" className="w-[400px]">
      <TabsList>
        {items.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContents>
        <TabsContent value="overview">Overview content</TabsContent>
        <TabsContent value="activity">Activity content</TabsContent>
        <TabsContent value="settings">Settings content</TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

function ControlledTabs() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="w-[400px] space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {items.map((item) => (
            <TabsTrigger key={item.value} value={item.value}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContents>
          <TabsContent value="overview">Overview content</TabsContent>
          <TabsContent value="activity">Activity content</TabsContent>
          <TabsContent value="settings">Settings content</TabsContent>
        </TabsContents>
      </Tabs>

      <p className="text-sm text-muted-foreground">
        Current tab: <strong>{activeTab}</strong>
      </p>
    </div>
  );
}

export const Controlled: Story = {
  render: () => <ControlledTabs />,
};

export const DifferentContentHeights: Story = {
  render: () => (
    <Tabs defaultValue="short" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="short">Short</TabsTrigger>
        <TabsTrigger value="medium">Medium</TabsTrigger>
        <TabsTrigger value="long">Long</TabsTrigger>
      </TabsList>

      <TabsContents>
        <TabsContent value="short">
          <div className="rounded-lg border p-4">Short content.</div>
        </TabsContent>

        <TabsContent value="medium">
          <div className="rounded-lg border p-4 space-y-2">
            <h3 className="font-semibold">Medium content</h3>
            <p>First paragraph of content.</p>
            <p>Second paragraph of content.</p>
          </div>
        </TabsContent>

        <TabsContent value="long">
          <div className="rounded-lg border p-4 space-y-2">
            <h3 className="font-semibold">Long content</h3>
            {Array.from({ length: 6 }, (_, index) => (
              <p key={index}>
                This is paragraph {index + 1} with some example content.
              </p>
            ))}
          </div>
        </TabsContent>
      </TabsContents>
    </Tabs>
  ),
};

export const ManyTabs: Story = {
  render: () => (
    <Tabs defaultValue="tab-1" className="w-[500px]">
      <TabsList>
        {Array.from({ length: 5 }, (_, index) => (
          <TabsTrigger key={index} value={`tab-${index + 1}`}>
            Tab {index + 1}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContents>
        {Array.from({ length: 5 }, (_, index) => (
          <TabsContent key={index} value={`tab-${index + 1}`}>
            Content for tab {index + 1}
          </TabsContent>
        ))}
      </TabsContents>
    </Tabs>
  ),
};
