import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import {
  Timeline,
  TimelineCurrentTime,
  TimelineGrid,
  TimelineHeader,
  TimelineRow,
  TimelineProvider,
  TimelineSlot,
  TimelineSlotContent,
  TimelineSlotLabel,
  type TimelineRowData,
  type TimelineSlotData,
} from "./timeline";

const rows: TimelineRowData[] = [
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
];

const initialSlots: TimelineSlotData[] = [
  {
    id: "slot-1",
    rowId: "design",
    startTime: "09:30",
    duration: 90,
    title: "Wireframes",
  },
  {
    id: "slot-2",
    rowId: "engineering",
    startTime: "11:00",
    duration: 120,
    title: "Implementation",
  },
];

const meta = {
  title: "Shared/UI/Timeline",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => {
    return (
      <TimelineProvider config={{ startHour: 8, endHour: 18, snapIntervalMinutes: 15, columnWidth: 120 }}>
        <Timeline slots={initialSlots} rows={rows}>
          <TimelineGrid>
            <TimelineHeader columnLabel="Team" />
            {rows.map((row) => (
              <TimelineRow
                key={row.id}
                row={row}
                slots={initialSlots}
                renderRowHeader={(item: TimelineRowData) => (
                  <span className="px-3">{item.label}</span>
                )}
              >
                {(slot: TimelineSlotData) => (
                  <TimelineSlot slot={slot} asChild>
                    <div>
                      <TimelineSlotLabel>{slot.title}</TimelineSlotLabel>
                      <TimelineSlotContent>{slot.duration} min</TimelineSlotContent>
                    </div>
                  </TimelineSlot>
                )}
              </TimelineRow>
            ))}
          </TimelineGrid>
        </Timeline>
      </TimelineProvider>
    );
  },
};

export const Interactive: Story = {
  render: () => {
    const [slots, setSlots] = useState(initialSlots);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          Drag slots to reschedule them. Engineering is a read-only row.
        </p>
        <TimelineProvider
          config={{
            startHour: 8,
            endHour: 18,
            snapIntervalMinutes: 30,
            columnWidth: 120,
          }}
          onValidateDrop={(slotId, _newTime, newRowId) => {
            const slot = slots.find((item) => item.id === slotId);
            return slot?.rowId !== "engineering" && newRowId !== "engineering";
          }}
          onSlotPositionChange={async (slotId, newTime, newRowId) => {
            setSlots((current) =>
              current.map((slot) =>
                slot.id === slotId
                  ? { ...slot, startTime: newTime, rowId: newRowId }
                  : slot,
              ),
            );
            return true;
          }}
          onSlotClick={setSelectedSlot}
        >
          <Timeline slots={slots} rows={rows}>
            <TimelineGrid>
              <TimelineHeader columnLabel="Team" />
              {rows.map((row) => (
                <TimelineRow
                  key={row.id}
                  row={row}
                  slots={slots}
                  renderRowHeader={(item: TimelineRowData) => (
                    <span className="px-3">{item.label}</span>
                  )}
                >
                  {(slot: TimelineSlotData) => (
                    <TimelineSlot
                      slot={slot}
                      asChild
                      className={
                        row.id === "engineering"
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary text-primary-foreground"
                      }
                    >
                      <div>
                        <TimelineSlotLabel>{slot.title}</TimelineSlotLabel>
                        <TimelineSlotContent>
                          {slot.duration} min
                        </TimelineSlotContent>
                      </div>
                    </TimelineSlot>
                  )}
                </TimelineRow>
              ))}
            </TimelineGrid>
          </Timeline>
        </TimelineProvider>
        <p className="text-sm text-muted-foreground">
          {selectedSlot
            ? `Selected: ${slots.find((slot) => slot.id === selectedSlot)?.title ?? selectedSlot}`
            : "Select a slot to see its title."}
        </p>
      </div>
    );
  },
};

export const CurrentTime: Story = {
  render: () => {
    const currentHour = new Date().getHours();
    const startHour = Math.max(0, currentHour - 2);
    const endHour = Math.min(24, currentHour + 3);
    const currentRows: TimelineRowData[] = [
      { id: "design", label: "Design" },
      { id: "engineering", label: "Engineering" },
    ];
    const currentSlots: TimelineSlotData[] = [
      {
        id: "current-slot-1",
        rowId: "design",
        startTime: `${String(Math.min(startHour + 1, endHour - 1)).padStart(2, "0")}:00`,
        duration: 45,
        title: "Planning",
      },
      {
        id: "current-slot-2",
        rowId: "engineering",
        startTime: `${String(Math.min(startHour + 2, endHour - 1)).padStart(2, "0")}:00`,
        duration: 45,
        title: "Review",
      },
    ];

    return (
      <div className="w-full overflow-x-auto">
        <TimelineProvider
          config={{
            startHour,
            endHour,
            snapIntervalMinutes: 15,
            columnWidth: 120,
          }}
          className="min-w-[760px]"
        >
          <Timeline slots={currentSlots} rows={currentRows}>
            <TimelineGrid>
              <TimelineHeader columnLabel="Team" />
              <TimelineCurrentTime />
              {currentRows.map((row) => (
                <TimelineRow
                  key={row.id}
                  row={row}
                  slots={currentSlots}
                  renderRowHeader={(item: TimelineRowData) => (
                    <span className="px-3">{item.label}</span>
                  )}
                >
                  {(slot: TimelineSlotData) => (
                    <TimelineSlot slot={slot} asChild className="bg-primary text-primary-foreground">
                      <div>
                        <TimelineSlotLabel>{slot.title}</TimelineSlotLabel>
                        <TimelineSlotContent>{slot.duration} min</TimelineSlotContent>
                      </div>
                    </TimelineSlot>
                  )}
                </TimelineRow>
              ))}
            </TimelineGrid>
          </Timeline>
        </TimelineProvider>
      </div>
    );
  },
};
