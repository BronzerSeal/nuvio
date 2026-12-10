"use client";

import { useParams } from "next/navigation";
import { useTaskDashboard } from "@/entity/task/queries/queries";

import BarChart from "@shared/ui/bkit/charts/bar-chart";
import BarXAxis from "@shared/ui/bkit/charts/bar-x-axis";
import Grid from "@shared/ui/bkit/charts/grid";
import { ChartTooltip } from "@shared/ui/bkit/charts/tooltip";
import Bar from "@shared/ui/bkit/charts/bar";

export function Overview() {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data } = useTaskDashboard(companyId ?? "", Boolean(companyId));
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const chartData = monthNames.map((name, month) => ({
    name,
    total: data?.monthlyCompleted[month]?.total ?? 0,
  }));

  return (
    <div className="h-[350px] w-full">
      <BarChart aspectRatio="auto" className="h-full" data={chartData}>
        <Grid
          horizontal
          stroke="color-mix(in oklch, var(--chart-grid) 72%, transparent)"
        />
        <Bar dataKey="total" fill="var(--chart-1)" />
        <BarXAxis maxLabels={12} />
        <ChartTooltip />
      </BarChart>
    </div>
  );
}

export default Overview;
