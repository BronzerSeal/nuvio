import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Globe, Search, Send } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";

const meta = {
  title: "Shared/UI/Input Group",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputWithAddon: Story = {
  render: () => (
    <InputGroup className="w-[320px]">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="xs">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const TextAddon: Story = {
  render: () => (
    <InputGroup className="w-[320px]">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="example.com" />
    </InputGroup>
  ),
};

export const Textarea: Story = {
  render: () => (
    <InputGroup className="w-[320px]">
      <InputGroupTextarea placeholder="Write a comment..." />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="sm">
          <Send />
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const BlockStartAddon: Story = {
  render: () => (
    <InputGroup className="w-[320px]">
      <InputGroupAddon align="block-start" className="border-b">
        <InputGroupText>
          <Globe />
          Website address
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput placeholder="example.com" />
    </InputGroup>
  ),
};

export const ButtonSizes: Story = {
  render: () => (
    <div className="w-[320px] space-y-3">
      {(["xs", "sm", "icon-xs", "icon-sm"] as const).map((size) => (
        <InputGroup key={size}>
          <InputGroupInput placeholder={`Button size: ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size={size}
              aria-label={size.startsWith("icon") ? "Send" : undefined}
              variant="outline"
            >
              <Send />
              {!size.startsWith("icon") && "Send"}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
};

export const InvalidAndDisabled: Story = {
  render: () => (
    <div className="w-[320px] space-y-3">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>name@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-invalid
          defaultValue="invalid"
          aria-label="Email"
        />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <Globe />
        </InputGroupAddon>
        <InputGroupInput disabled placeholder="Unavailable" />
      </InputGroup>
    </div>
  ),
};
