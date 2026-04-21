import { Badge } from "./ui/badge";
import type { Task } from "@/types/types";

interface TaskStatusBadgeProps {
  status: Task["status"];
}

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  const variants: Record<Task["status"], string> = {
    Concluída: "bg-green-50 text-green-700 hover:bg-green-50/80",
    "Em andamento": "bg-blue-50 text-blue-700 hover:bg-blue-50/80",
    Pendente: "bg-red-50 text-red-700 hover:bg-red-50/80",
  };

  return (
    <Badge variant="secondary" className={variants[status]}>
      {status}
    </Badge>
  );
}
