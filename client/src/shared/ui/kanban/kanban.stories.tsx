import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHandle,
  KanbanItem,
  KanbanItemHandle,
  KanbanOverlay,
} from "./kanban";

const meta = {
  title: "Shared/UI/Kanban",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

type Task = { id: string; title: string };

export const Default: Story = {
  render: () => {
    const [columns, setColumns] = useState<Record<string, Task[]>>({
      todo: [
        { id: "task-1", title: "Write documentation" },
        { id: "task-2", title: "Create wireframes" },
      ],
      progress: [{ id: "task-3", title: "Build dashboard" }],
      done: [{ id: "task-4", title: "Review API" }],
    });

    return (
      <Kanban
        value={columns}
        onValueChange={setColumns}
        getItemValue={(item) => item.id}
      >
        <KanbanBoard>
          {Object.entries(columns).map(([columnId, items]) => (
            <KanbanColumn
              key={columnId}
              value={columnId}
              className="rounded-lg border bg-muted/30 p-3"
            >
              <KanbanColumnHandle className="mb-2 flex cursor-grab items-center justify-between font-medium capitalize opacity-100">
                <span>{columnId}</span>
                <span className="text-xs text-muted-foreground">{items.length}</span>
              </KanbanColumnHandle>
              <KanbanColumnContent value={columnId}>
                {items.map((item) => (
                  <KanbanItem
                    key={item.id}
                    value={item.id}
                    className="rounded-md border bg-background p-3 text-sm"
                  >
                    <KanbanItemHandle>{item.title}</KanbanItemHandle>
                  </KanbanItem>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          ))}
        </KanbanBoard>
        <KanbanOverlay className="rounded-md border-2 border-dashed bg-background p-3 shadow-lg">
          {({ value, variant }) => (
            <div className="text-sm font-medium">
              Moving {variant}: {value}
            </div>
          )}
        </KanbanOverlay>
      </Kanban>
    );
  },
};

export const EmptyColumns: Story = {
  render: () => {
    const [columns, setColumns] = useState<Record<string, Task[]>>({
      backlog: [],
      progress: [],
      done: [],
    });

    return (
      <Kanban
        value={columns}
        onValueChange={setColumns}
        getItemValue={(item) => item.id}
      >
        <KanbanBoard>
          {Object.keys(columns).map((columnId) => (
            <KanbanColumn
              key={columnId}
              value={columnId}
              className="min-h-40 rounded-lg border bg-muted/30 p-3"
            >
              <KanbanColumnHandle className="mb-3 font-medium capitalize opacity-100">
                {columnId}
              </KanbanColumnHandle>
              <KanbanColumnContent value={columnId}>
                <p className="text-sm text-muted-foreground">Drop tasks here</p>
              </KanbanColumnContent>
            </KanbanColumn>
          ))}
        </KanbanBoard>
        <KanbanOverlay />
      </Kanban>
    );
  },
};

export const DisabledItemsAndColumns: Story = {
  render: () => {
    const [columns, setColumns] = useState<Record<string, Task[]>>({
      todo: [
        { id: "locked-task", title: "This task cannot be dragged" },
        { id: "movable-task", title: "This task can be moved" },
      ],
      locked: [{ id: "locked-column-task", title: "This column is disabled" }],
    });

    return (
      <Kanban
        value={columns}
        onValueChange={setColumns}
        getItemValue={(item) => item.id}
      >
        <KanbanBoard>
          {Object.entries(columns).map(([columnId, items]) => (
            <KanbanColumn
              key={columnId}
              value={columnId}
              disabled={columnId === "locked"}
              className="min-h-40 rounded-lg border bg-muted/30 p-3"
            >
              <KanbanColumnHandle className="mb-3 font-medium capitalize opacity-100">
                {columnId}
              </KanbanColumnHandle>
              <KanbanColumnContent value={columnId}>
                {items.map((item) => (
                  <KanbanItem
                    key={item.id}
                    value={item.id}
                    disabled={item.id === "locked-task"}
                    className="rounded-md border bg-background p-3 text-sm"
                  >
                    <KanbanItemHandle>{item.title}</KanbanItemHandle>
                  </KanbanItem>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          ))}
        </KanbanBoard>
        <KanbanOverlay />
      </Kanban>
    );
  },
};
