"use client";

import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@shared/ui/avatar";
import { useTaskDashboard } from "@/entity/task/queries/queries";

const initials = (name: string) =>
  name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

export function RecentSales() {
  const { companyId } = useParams<{ companyId?: string }>();
  const { data, isLoading } = useTaskDashboard(companyId ?? "", Boolean(companyId));

  if (isLoading) return <div className="text-sm text-muted-foreground">Loading activity…</div>;
  if (!data?.recentActivity.length) {
    return <div className="text-sm text-muted-foreground">No recent task activity</div>;
  }

  return (
    <div className="space-y-8">
      {data.recentActivity.map((activity) => {
        const action = activity.type === "created"
          ? "created a task"
          : `moved a task to ${activity.status === "done" ? "Done" : "In Progress"}`;
        return (
          <div className="flex items-center gap-4" key={activity.id}>
            <Avatar className="h-9 w-9">
              <AvatarImage src={activity.user.image ?? undefined} alt={activity.user.name} />
              <AvatarFallback>{initials(activity.user.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-none font-medium">{activity.user.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {action}: {activity.task.title}
              </p>
            </div>
            <time className="text-xs text-muted-foreground" dateTime={activity.createdAt}>
              {new Date(activity.createdAt).toLocaleDateString()}
            </time>
          </div>
        );
      })}
    </div>
  );
}
