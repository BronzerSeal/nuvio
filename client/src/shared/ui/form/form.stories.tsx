import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Input } from "@shared/ui/input";
import { Button } from "@shared/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";

const meta = {
  title: "Shared/UI/Form",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const form = useForm({ defaultValues: { username: "" } });
    return (
      <Form {...form}>
        <form className="w-[320px] space-y-4" onSubmit={form.handleSubmit(() => {})}>
          <FormField
            control={form.control}
            name="username"
            rules={{ required: "Username is required." }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl><Input placeholder="Enter username" {...field} /></FormControl>
                <FormDescription>Your public display name.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    );
  },
};

export const ValidSubmission: Story = {
  render: () => {
    const form = useForm({ defaultValues: { username: "Ada Lovelace" } });
    const [submitted, setSubmitted] = useState(false);

    return (
      <Form {...form}>
        <form
          className="w-[320px] space-y-4"
          onSubmit={form.handleSubmit(() => setSubmitted(true))}
        >
          <FormField
            control={form.control}
            name="username"
            rules={{ required: "Username is required." }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Enter username" {...field} />
                </FormControl>
                <FormDescription>Your public display name.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Save profile</Button>
          {submitted && (
            <p className="text-sm text-green-600">Profile saved successfully.</p>
          )}
        </form>
      </Form>
    );
  },
};
