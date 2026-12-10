"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { useParams } from "next/navigation";
import { CheckCircle, LayoutDashboard, ShieldAlert, Users } from "lucide-react";
import { useTaskAnalytics } from "@/entity/task/queries/queries";

const AnalyticsCards = () => {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data, isLoading } = useTaskAnalytics(
    companyId ?? "",
    Boolean(companyId),
  );

  const cards = [
    {
      title: "Active Boards",
      description: "Boards containing tasks",
      value: data?.cards?.activeBoards,
      icon: LayoutDashboard,
    },
    {
      title: "High Priority",
      description: "High-priority tasks",
      value: data?.cards?.highPriority,
      icon: ShieldAlert,
    },
    {
      title: "Team Members",
      description: "Members in this company",
      value: data?.cards?.teamMembers,
      icon: Users,
    },
    {
      title: "On-time Completion",
      description: "Tasks completed before due date",
      value: data?.cards?.onTimeCompletion,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, description, value, icon: Icon }) => (
        <Card key={title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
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

export default AnalyticsCards;
