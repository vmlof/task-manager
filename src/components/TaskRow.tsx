import { format } from "date-fns";
import { TableCell, TableRow } from "./ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { TaskStatusBadge } from "./TaskStatusBadge";
import { TaskActions } from "./TaskActions";
import type { Task } from "@/types/types";

interface TaskRowProps {
  task: Task;
  onUpdateStatus: (taskId: number, newStatus: Task["status"]) => Promise<void>;
  onDelete: (taskId: number) => Promise<void>;
}

export function TaskRow({ task, onUpdateStatus, onDelete }: TaskRowProps) {
  return (
    <TableRow>
      <TableCell className="max-w-50 truncate font-medium">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-default">{task.title}</span>
          </TooltipTrigger>
          <TooltipContent>
            <p>{task.title}</p>
          </TooltipContent>
        </Tooltip>
      </TableCell>
      <TableCell className="max-w-75 truncate">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="cursor-default">{task.description}</span>
          </TooltipTrigger>
          <TooltipContent>
            <p>{task.description}</p>
          </TooltipContent>
        </Tooltip>
      </TableCell>
      <TableCell>
        {task.dueDate ? format(new Date(task.dueDate), "dd/MM/yyyy") : "-"}
      </TableCell>
      <TableCell>
        <TaskStatusBadge status={task.status} />
      </TableCell>
      <TableCell className="text-right">
        <TaskActions
          task={task}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      </TableCell>
    </TableRow>
  );
}
