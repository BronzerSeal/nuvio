"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { useParams } from "next/navigation";
import { useTaskAnalytics } from "@/entity/task/queries/queries";
import { AnalyticsChart } from "./analytics-chart";
import { SimpleBarList } from "./simple-bar-list";
import AnalyticsCards from "./analytics-cards";

export function Analytics() {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data: analytics } = useTaskAnalytics(
    companyId ?? "",
    Boolean(companyId),
  );

  const statusItems = [
    {
      name: "Backlog",
      value:
        analytics?.status.find((item) => item.name === "backlog")?.total ?? 0,
    },
    {
      name: "In Progress",
      value:
        analytics?.status.find((item) => item.name === "inProgress")?.total ??
        0,
    },
    {
      name: "Done",
      value: analytics?.status.find((item) => item.name === "done")?.total ?? 0,
    },
  ];
  const workloadItems = (analytics?.workload ?? [])
    .slice()
    .sort((a, b) => b.tasks - a.tasks)
    .slice(0, 3)
    .map((member) => ({
      name: member.name,
      value: member.tasks,
    }));

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Task activity</CardTitle>
          <CardDescription>
            Tasks created and completed over the last 7 days
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6">
          <AnalyticsChart />
        </CardContent>
      </Card>
      <AnalyticsCards />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle>Tasks by Status</CardTitle>
            <CardDescription>Distribution of tasks by category</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={statusItems}
              barClass="bg-primary"
              valueFormatter={(n) => `${n}`}
            />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Team Workload</CardTitle>
            <CardDescription>Tasks assigned to team members</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={workloadItems}
              barClass="bg-muted-foreground"
              valueFormatter={(n) => `${n}`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
