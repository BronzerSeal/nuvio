import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { Button } from "@shared/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogTitle,
  Modal,
} from ".";

const meta = {
  title: "Shared/UI/Dialog",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    open: false,
    onClose: fn(),
    title: "Dialog",
    children: "Dialog content",
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ModalExample: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Create project"
          description="Add a new project to your workspace."
        >
          <div className="mt-4">
            <label className="mb-2 block text-sm font-medium" htmlFor="project-name">
              Project name
            </label>
            <input
              id="project-name"
              className="h-9 w-full rounded-md border bg-background px-3 text-sm"
              placeholder="My project"
            />
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Create</Button>
          </DialogFooter>
        </Modal>
      </>
    );
  },
};

export const HeadlessPrimitives: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open primitives dialog
        </Button>
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogPanel showCloseButton className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Archive project?</DialogTitle>
              <DialogDescription>
                The project will be moved to the archive.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => setOpen(false)}>
                Archive
              </Button>
            </DialogFooter>
          </DialogPanel>
        </Dialog>
      </>
    );
  },
};
