import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import { Button } from "@shared/ui/button";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = {
  title: "Shared/UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-[360px]">
      <CardHeader>
        <CardTitle>Project overview</CardTitle>
        <CardDescription>A summary of your current project.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Content goes inside the card.</p>
      </CardContent>
    </Card>
  ),
};

export const Small: Story = {
  args: {
    size: "sm",
  },
  render: (args) => (
    <Card {...args} className="w-[360px]">
      <CardHeader>
        <CardTitle>Small card</CardTitle>
        <CardDescription>Compact card spacing.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Smaller internal spacing is applied automatically.</p>
      </CardContent>
    </Card>
  ),
};

export const WithActionAndFooter: Story = {
  render: () => (
    <Card className="w-[360px]">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Manage the plan for this workspace.</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Manage
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Up to 10 members and 50 projects.</p>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground">$24/month</span>
        <Button size="sm">Upgrade</Button>
      </CardFooter>
    </Card>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Card className="w-[320px]">
      <Image
        src="/logo.png"
        alt="Nuvio"
        width={320}
        height={128}
        className="h-32 w-full bg-muted object-contain"
      />
      <CardHeader>
        <CardTitle>Nuvio</CardTitle>
        <CardDescription>Visual workflow workspace.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

