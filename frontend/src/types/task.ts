export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "completed" | "archived";
  priority: "low" | "medium" | "high";
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}
