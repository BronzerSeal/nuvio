"use client";

import AreaChart, { Area } from "@shared/ui/bkit/charts/area-chart";
import Grid from "@shared/ui/bkit/charts/grid";
import { ChartTooltip } from "@shared/ui/bkit/charts/tooltip";
import XAxis from "@shared/ui/bkit/charts/x-axis";

import { useParams } from "next/navigation";
import { useTaskAnalytics } from "@/entity/task/queries/queries";

const parseDateOnly = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export function AnalyticsChart() {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data, isLoading, isError } = useTaskAnalytics(
    companyId ?? "",
    Boolean(companyId),
  );

  const chartData = (data?.days ?? []).map((item) => ({
    date: parseDateOnly(item.date),
    created: item.created,
    completed: item.completed,
  }));

  if (isError) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
        Failed to load task analytics
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <Legend color="var(--chart-1)" label="Created" />
        <Legend color="var(--chart-2)" label="Completed" />
      </div>
      <div className="h-[300px] w-full">
        <AreaChart
          aspectRatio="auto"
          className="h-full"
          data={chartData}
          loadingLabel="Loading analytics"
          margin={{ top: 10, right: 14, bottom: 18, left: 14 }}
          status={isLoading ? "loading" : "ready"}
          style={{ height: "100%" }}
        >
          <Grid
            horizontal
            stroke="color-mix(in oklch, var(--chart-grid) 72%, transparent)"
          />
          <Area
            dataKey="created"
            fill="var(--chart-1)"
            fillOpacity={0.24}
            stroke="var(--chart-1)"
          />
          <Area
            dataKey="completed"
            fill="var(--chart-2)"
            fillOpacity={0.2}
            stroke="var(--chart-2)"
          />
          <XAxis numTicks={7} />
          <ChartTooltip
            rows={(point) => [
              {
                color: "var(--chart-1)",
                label: "Created",
                value: point.created as number,
              },
              {
                color: "var(--chart-2)",
                label: "Completed",
                value: point.completed as number,
              },
            ]}
          />
        </AreaChart>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}
