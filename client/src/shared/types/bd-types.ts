import { CompanyIcon } from "@/entity/company";

export type User = {
  createdAt: string;
  email: string;
  emailVerified: boolean;
  id: string;
  image: null | string;
  bio: string;
  name: string;
  updatedAt: string;
};

export type UserWithMembershipsId = Omit<
  User,
  "createdAt" | "emailVerified" | "updatedAt"
> & {
  isMember: boolean;
  memberships: string[] | [];
};

export type UserWithUrls = User & {
  urls: { value: string }[];
};

export type CroppedUser = {
  id: string;
  email: string;
  image: string | undefined;
  name: string;
  bio: string;
};

export type Company = {
  id: string;
  name: string;
  logo: CompanyIcon;
  plan: string;
  createdAt: string;
};

export type Board = {
  companyId: string;
  createdAt: Date;
  id: string;
  name: string;
};

export type Task = {
  id: string;
  assigneeId: string;
  boardId: string;

  title: string;
  description: string | null;
  priority: "low" | "medium" | "high";
  status: "backlog" | "inProgress" | "done";
  dueDate?: string;

  assignee?: {
    id: string;
    image: string | undefined;
    name: string;
    email: string;
  };

  createdAt: Date;
};

export type TaskOverview = {
  myTasks: number;
  inProgress: number;
  overdue: number;
  completed: number;
};

export type TaskDashboard = {
  year: number;
  monthlyCompleted: { month: number; total: number }[];
  recentActivity: {
    id: string;
    type: "created" | "statusChanged";
    status: "inProgress" | "done" | null;
    createdAt: string;
    task: { id: string; title: string };
    user: { id: string; name: string; email: string; image: string | null };
  }[];
};

export type TaskAnalytics = {
  days: {
    date: string;
    created: number;
    completed: number;
  }[];
  status: { name: "backlog" | "inProgress" | "done"; total: number }[];
  workload: { id: string; name: string; tasks: number }[];
  cards: {
    activeBoards: number;
    highPriority: number;
    teamMembers: number;
    onTimeCompletion: number;
  };
};

export type Membership = {
  companyId: string;
  createdAt: string;
  id: string;
  role: "member" | "admin" | "owner";
  userId: string;
};

export type MembershipWithUser = Membership & { user: CroppedUser };

export type BoardWithTasks = Board & {
  tasks: Task[];
};

export type CursorPaginationResponse<T> = {
  data: T[];
  nextCursor: string | null;
  hasNextPage: boolean;
};

//TIMELINE

export type Timeline = {
  companyId: string;
  id: string;
};

export type TimelineRow = {
  capacity: number;
  id: string;
  label: string;
  timelineId: string;
};

export type TimelineTask = {
  id: string;
  attendees: number;
  duration: number;
  rowId: string;
  startTime: string;
  title: string;
  type: string;
};

//AVAILABILITY

export interface TimeSpan {
  active?: boolean;
  id: string;
  week_day: number; // 0-6 - Sunday-Saturday
  start_time: string; // "HH:mm"
  end_time: string; // "HH:mm"
}

export type Availability = {
  companyId: string;
  id: string;
};

//CHAT

export type ChatMember = {
  id: string;
  user: CroppedUser;
};

export type ChatMessage = {
  id: string;
  chatId: string;
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
};
