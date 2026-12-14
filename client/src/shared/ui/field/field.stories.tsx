import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Input } from "@shared/ui/input";
import {
  Checkbox,
  CheckboxIndicator,
} from "@shared/ui/checkbox/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "./field";

const meta = {
  title: "Shared/UI/Field",
  component: Field,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  render: () => (
    <Field className="w-[320px]" orientation="vertical">
      <FieldLabel>Display name</FieldLabel>
      <FieldContent>
        <Input defaultValue="Alex Morgan" />
        <FieldDescription>This name is visible to other members.</FieldDescription>
      </FieldContent>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field className="w-[320px]" data-invalid>
      <FieldLabel>Email</FieldLabel>
      <Input aria-invalid defaultValue="invalid-email" />
      <FieldError errors={[{ message: "Enter a valid email address." }]} />
    </Field>
  ),
};

export const Fieldset: Story = {
  render: () => (
    <FieldSet className="w-[320px]">
      <FieldLegend>Preferences</FieldLegend>
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox
            id="email-notifications"
            defaultChecked
            className="size-4 rounded border border-input bg-background data-[state=checked]:border-primary data-[state=checked]:bg-primary"
          >
            <CheckboxIndicator className="size-3 text-primary-foreground" />
          </Checkbox>
          <FieldLabel htmlFor="email-notifications">Email notifications</FieldLabel>
        </Field>
        <FieldSeparator>Privacy</FieldSeparator>
        <Field orientation="horizontal">
          <Checkbox
            id="share-activity"
            className="size-4 rounded border border-input bg-background"
          >
            <CheckboxIndicator className="size-3 text-primary-foreground" />
          </Checkbox>
          <FieldLabel htmlFor="share-activity">Share activity</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};

export const Orientations: Story = {
  render: () => (
    <div className="w-[360px] space-y-6">
      <Field orientation="horizontal">
        <FieldTitle>Horizontal</FieldTitle>
        <FieldContent>
          <Input defaultValue="Aligned in one row" />
          <FieldDescription>Label and control share a row.</FieldDescription>
        </FieldContent>
      </Field>
      <FieldGroup>
        <Field orientation="responsive">
          <FieldTitle>Responsive</FieldTitle>
          <FieldContent>
            <Input defaultValue="Resize the canvas" />
            <FieldDescription>
              Stacks on narrow layouts and aligns horizontally when space allows.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </div>
  ),
};

export const LegendAndErrors: Story = {
  render: () => (
    <FieldSet className="w-[320px]">
      <FieldLegend variant="label">Account details</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldTitle>Email address</FieldTitle>
          <Input aria-invalid defaultValue="not-an-email" />
          <FieldDescription>Use the address associated with your account.</FieldDescription>
          <FieldError
            errors={[
              { message: "Enter a valid email address." },
              { message: "Email address is required." },
              { message: "Enter a valid email address." },
            ]}
          />
        </Field>
        <FieldSeparator />
        <Field>
          <FieldTitle>Display name</FieldTitle>
          <Input defaultValue="Alex Morgan" />
          <FieldError>Choose a display name that is at least 3 characters.</FieldError>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};
