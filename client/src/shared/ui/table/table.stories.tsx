import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Table, type TableColumn } from "./index";

const meta = {
  title: "Shared/UI/Table",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

type Row = { id: string; name: string; role: string; status: string };

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    const data: Row[] = [
      { id: "1", name: "Alex Morgan", role: "Designer", status: "Active" },
      { id: "2", name: "Jamie Lee", role: "Developer", status: "Away" },
      { id: "3", name: "Sam Rivera", role: "Manager", status: "Active" },
    ];
    const columns: TableColumn<Row>[] = [
      { key: "name", header: "Name", sortable: true },
      { key: "role", header: "Role" },
      { key: "status", header: "Status", sortable: true },
    ];

    return (
      <Table
        data={data}
        columns={columns}
        getRowId={(row) => row.id}
        selectable
        resizable
        reorderable
        selectedRowIds={selected}
        onSelectionChange={setSelected}
        height={220}
        className="rounded-lg"
      />
    );
  },
};
