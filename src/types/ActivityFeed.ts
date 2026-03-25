export type ActivityEvent = {
  id: string;
  type: "auth" | "project" | "task" | "security" | "user";
  title: string;
  description?: string;
  at: string;
};
