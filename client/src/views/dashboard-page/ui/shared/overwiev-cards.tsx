"use client";

import { useParams } from "next/navigation";
import { CheckCircle, ClockAlert, ListTodo, LoaderCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@shared/ui/card";
import { useTaskOverview } from "@/entity/task/queries/queries";

const OverviewCards = () => {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data, isLoading } = useTaskOverview(
    companyId ?? "",
    Boolean(companyId),
  );

  const cards = [
    {
      title: "My Tasks",
      description: "Tasks assigned to me",
      value: data?.myTasks,
      icon: ListTodo,
    },
    {
      title: "In Progress",
      description: "Tasks in progress",
      value: data?.inProgress,
      icon: LoaderCircle,
    },
    {
      title: "Overdue",
      description: "Overdue tasks",
      value: data?.overdue,
      icon: ClockAlert,
    },
    {
      title: "Completed",
      description: "Completed in a week",
      value: data?.completed,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, description, value, icon: Icon }) => (
        <Card key={title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className={`h-4 w-4 text-muted-foreground `} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {isLoading ? "-" : (value ?? 0)}
            </div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default OverviewCards;
