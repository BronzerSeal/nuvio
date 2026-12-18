import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

import { Calendar } from "./calendar";

const meta = {
  title: "Shared/UI/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    buttonVariant: {
      control: "select",
      options: ["default", "outline", "secondary", "ghost", "destructive", "link"],
    },
    captionLayout: {
      control: "select",
      options: ["label", "dropdown", "dropdown-months", "dropdown-years"],
    },
    showOutsideDays: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Calendar mode="single" />,
};

export const SelectedDate: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>(new Date());

    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    );
  },
};

export const Range: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 6)),
    });

    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={2}
        className="rounded-md border"
      />
    );
  },
};

export const Multiple: Story = {
  render: () => {
    const today = new Date();
    const [dates, setDates] = useState<Date[]>([
      today,
      new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3),
      new Date(today.getFullYear(), today.getMonth(), today.getDate() + 8),
    ]);

    return (
      <Calendar
        mode="multiple"
        required={false}
        selected={dates}
        onSelect={(next) => setDates(next ?? [])}
        className="rounded-md border"
      />
    );
  },
};

export const DropdownCaption: Story = {
  render: () => (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(new Date().getFullYear() - 2, 0)}
      endMonth={new Date(new Date().getFullYear() + 2, 11)}
      className="rounded-md border"
    />
  ),
};

export const DisabledDates: Story = {
  render: () => (
    <Calendar
      mode="single"
      disabled={[
        { before: new Date() },
        new Date(new Date().getFullYear(), new Date().getMonth(), 15),
      ]}
      className="rounded-md border"
    />
  ),
};

